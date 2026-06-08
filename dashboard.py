import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from bio_controller import BioController
import os

# Set Page Config
st.set_page_config(
    page_title="Marine Ecoscan AI Platform V2",
    page_icon="🌊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Initialize Session State
if 'controller' not in st.session_state:
    st.session_state.controller = BioController()

controller = st.session_state.controller

# Styling
st.markdown("""
    <style>
    .main { background-color: #0e1117; }
    .stButton>button { width: 100%; border-radius: 5px; }
    h1, h2, h3 { color: #00BFFF !important; }
    .stMetricValue { color: #00FF00 !important; }
    .valid-seq { color: lightgreen; font-weight: bold; }
    .invalid-seq { color: red; font-weight: bold; }
    </style>
""", unsafe_allow_html=True)

def main():
    st.title("🌊 Marine Ecoscan AI Platform")
    
    # --- Sidebar Operations ---
    st.sidebar.title("⚙️ Operations")
    
    # 1. Model Persistence
    st.sidebar.subheader("💾 Model Management")
    if st.sidebar.button("Save Current Model"):
        path = controller.save_model("marine_model.joblib")
        st.sidebar.success(f"Saved to {path}")
        
    if st.sidebar.button("Load Pre-trained Model"):
        if os.path.exists("marine_model.joblib"):
            controller.load_model_from_disk("marine_model.joblib")
            st.sidebar.success("Model Loaded Successfully!")
        else:
            st.sidebar.error("No saved model found.")
            
    if st.sidebar.button("Train on Reference Data"):
        with st.spinner("Training Reference Model..."):
            controller.load_csv("reference_taxonomy.csv")
            controller.process_and_train("sequence", "class", k=4, model_type="Ensemble")
            st.sidebar.success("Reference Model Trained! Manual Prediction enabled.")

    st.sidebar.markdown("---")
    
    # 2. Config
    st.sidebar.subheader("🔬 Analysis Settings")
    k_mer_size = st.sidebar.slider("K-mer Size", 3, 6, 4)
    model_type = st.sidebar.selectbox("AI Model Architecture", ["Ensemble", "XGBoost", "Logistic Regression"])
    
    # --- Main Content ---
    t1, t2, t3, t4 = st.tabs(["🚀 Analysis & Input", "🧬 Genetic Landscape", "📊 Biodiversity Stats", "📚 Methodology"])
    
    # TAB 1: INPUT & ANALYSIS
    with t1:
        col1, col2 = st.columns([1, 1])
        
        with col1:
            st.subheader("1. Data Ingestion")
            input_method = st.radio("Input Source", ["Upload File (CSV/FASTQ)", "Manual Sequence Entry"])
            
            if input_method == "Upload File (CSV/FASTQ)":
                uploaded_file = st.file_uploader("Upload eDNA File", type=['csv', 'fastq', 'fq'])
                if uploaded_file:
                    with open("temp_upload", "wb") as f:
                        f.write(uploaded_file.getbuffer())
                    
                    if uploaded_file.name.endswith('.csv'):
                        valid, head, cols = controller.load_csv("temp_upload")
                        if valid:
                            st.success(f"Loaded CSV: {len(controller.df)} records")
                            seq_col = st.selectbox("Sequence Column", cols)
                            cls_col = st.selectbox("Class Column", cols)
                    else:
                        content = uploaded_file.getvalue().decode("utf-8")
                        controller.df = controller.parse_fastq(content)
                        st.success(f"Parsed FASTQ: {len(controller.df)} sequences.")
                        seq_col = 'sequence'
                        cls_col = 'class'
                    
                    if st.button("Training & Analysis Pipeline", type="primary"):
                        with st.spinner("Running Feature Extraction, Training, and Clustering..."):
                            results = controller.process_and_train(seq_col, cls_col, k=k_mer_size, model_type=model_type)
                            st.session_state.results = results
                            is_sup = results.get('is_supervised', True)
                            if is_sup:
                                st.success("Analysis Complete! Model Trained.")
                            else:
                                st.warning("Supervised Training Skipped (Not enough classes). Unsupervised Mode Active.")

            else:
                # MANUAL INPUT WITH STRICT VALIDATION
                st.info("Enter DNA sequence (Allowed: A, C, G, T, U).")
                raw_seq = st.text_area("DNA Sequence", "ATGC...")
                
                if st.button("Predict Taxonomy"):
                    res = controller.predict_single(raw_seq)
                    if "error" in res:
                        # Display Invalid Input Message Clearly
                        st.markdown(f"### ❌ {res['error']}")
                    else:
                        st.markdown(f"### Prediction: **{res['predicted_class']}**")
                        st.markdown(f"Confidence: **{res['confidence']:.2%}**")
                        if res['status'] != "Known Species":
                                st.warning(f"⚠️ Flagged as: {res['status']}")
                        else:
                                st.success("✅ Confidence High")

        with col2:
            st.subheader("2. Real-time Status")
            trained = (controller.model or controller.xgb_model)
            if 'results' in st.session_state and not trained:
                    model_status = "🟡 Unsupervised Only"
            elif trained:
                    model_status = "🟢 Trained"
            else:
                    model_status = "🔴 Untrained"
                    
            st.markdown(f"**Model State:** {model_status}")
            
            if 'results' in st.session_state:
                res = st.session_state.results
                if res.get('is_supervised', True):
                    st.metric("Accuracy", f"{res['accuracy']:.1%}")
                    st.metric("F1 Score", f"{res['f1_score']:.2f}")
                else:
                    st.info("Metrics not available in Unsupervised Mode.")
                st.metric("Anomalies Found", res['anomaly_count'])
    
    # TAB 2: LANDSCAPE (Plotly)
    with t2:
        if 'results' in st.session_state:
            res = st.session_state.results
            df = res['plot_df']
            
            view_mode = st.radio("View Mode", ["Supervised (Classes)", "Unsupervised (HDBSCAN Clusters)"], horizontal=True)
            
            if view_mode.startswith("Supervised"):
                color_col = 'label'
                title = "Genetic Decision Landscape (Supervised)"
            else:
                color_col = 'cluster_id'
                df['cluster_id'] = df['cluster_id'].astype(str)
                title = "Unsupervised Genetic Clusters (Discovery Mode)"
            
            fig = px.scatter(df, x='x', y='y', color=color_col, 
                             hover_data=['predicted_label', 'confidence'],
                             title=title,
                             color_continuous_scale='Viridis',
                             template='plotly_dark')
            
            anoms = df[df['is_anomaly']]
            fig.add_trace(go.Scatter(x=anoms['x'], y=anoms['y'], mode='markers', 
                                     marker=dict(symbol='x', color='red', size=10),
                                     name='Anomaly'))
            
            st.plotly_chart(fig, use_container_width=True)
        else:
            st.warning("Run analysis first.")

    # TAB 3: STATISTICS
    with t3:
        if 'results' in st.session_state:
            res = st.session_state.results
            c1, c2 = st.columns(2)
            with c1:
                st.markdown("### Species Richness")
                st.metric("Alpha Diversity", res['species_richness'])
            with c2:
                st.markdown("### Ecosystem Health")
                h = res['shannon_index']
                st.metric("Shannon Index", f"{h:.2f}")
            
            st.markdown("### Confusion Matrix")
            if res.get('is_supervised', True) and res['confusion_matrix'] is not None:
                fig_cm = px.imshow(res['confusion_matrix'], text_auto=True, color_continuous_scale='Blues')
                st.plotly_chart(fig_cm)
            else:
                 st.info("Confusion Matrix requires supervised training.")
    
    # TAB 4: DOCS
    with t4:
        st.markdown("""
        ### Methodology & Assumptions
        1.  **Strict Validation**: Inputs are screened for non-nucleotide characters (A, C, G, T, U only). Invalid inputs are rejected.
        2.  **K-mer Analysis**: DNA sequences are vectorized using normalized frequency counts.
        3.  **Unsupervised Discovery**: HDBSCAN identifies novel clusters in the PCA-projected space.
        """)

if __name__ == "__main__":
    main()
