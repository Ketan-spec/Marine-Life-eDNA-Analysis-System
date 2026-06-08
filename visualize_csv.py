import rerun as rr
import pandas as pd
import numpy as np

def main():
    print("Initializing Rerun...")
    rr.init("silva_taxonomy_visualization", spawn=True)

    csv_file = "silva_taxonomy_B.csv"
    print(f"Loading {csv_file}...")
    
    # Read the CSV. Since it's large, we'll read it all but might need optimization if it OOMs.
    # 760MB should fit in memory comfortably on most modern machines (overhead ~2-3x).
    try:
        df = pd.read_csv(csv_file)
    except Exception as e:
        print(f"Error reading CSV: {e}")
        return

    print(f"Loaded {len(df)} rows.")
    print("Columns:", df.columns.tolist())

    # Clean whitespace from column names if any
    df.columns = df.columns.str.strip()

    # 1. Visualize Class Distribution
    if 'class' in df.columns:
        print("Calculating class distribution...")
        class_counts = df['class'].value_counts()
        top_n = 50
        top_classes = class_counts.head(top_n)
        
        print(f"Logging top {top_n} classes to Rerun...")
        rr.log(
            "stats/class_distribution",
            rr.BarChart(top_classes.values)
        )
        # Log labels as a text log or maybe just rely on the bar chart tooltip if available, 
        # but Rerun 0.x BarChart is simple. 
        # We can log the names as a separate text document or console log for context.
        # Check if we can add labels to BarChart? Rerun BarChart takes a tensor.
        # The labels aren't directly supported in the simple BarChart API in older versions, 
        # but let's see. 
        # We'll log a text summary for the legend.
        
        summary_text = "Top Classes:\n" + "\n".join([f"{name}: {count}" for name, count in top_classes.items()])
        rr.log("stats/class_legend", rr.TextLog(summary_text))
        
    # 2. Visualize Sequence Lengths
    if 'sequence' in df.columns:
        print("Calculating sequence lengths...")
        # Calculate lengths
        lengths = df['sequence'].str.len()
        
        # Create a histogram
        # We can use numpy to bin the data
        hist, bin_edges = np.histogram(lengths, bins=50)
        
        print("Logging sequence length histogram to Rerun...")
        rr.log(
            "stats/sequence_length_histogram",
            rr.BarChart(hist)
        )
        
        stats = f"Sequence Length stats:\nMean: {lengths.mean():.2f}\nMin: {lengths.min()}\nMax: {lengths.max()}"
        rr.log("stats/sequence_stats", rr.TextLog(stats))

    print("Logging sample data entries...")
    # Log the first 10 entries as text
    for i in range(min(10, len(df))):
        entry = df.iloc[i]
        text_log = f"Row {i}:\nClass: {entry.get('class', 'N/A')}\nGenus: {entry.get('genus', 'N/A')}\nSequence Length: {len(str(entry.get('sequence', '')))}"
        rr.log(f"samples/{i}", rr.TextLog(text_log))

    print("Done! Check the Rerun viewer.")

if __name__ == "__main__":
    main()
