import rerun as rr
import numpy as np

def main():
    print("Initializing Rerun...")
    rr.init("sample_visualization", spawn=True)

    print("Generating sample data...")
    # Generate some random 3D points
    num_points = 1000
    positions = np.random.normal(0, 1, (num_points, 3))
    colors = np.random.randint(0, 255, (num_points, 3))

    print("Logging data to Rerun...")
    # Log the points to Rerun
    rr.log(
        "random_points",
        rr.Points3D(positions, colors=colors, radii=0.05)
    )
    
    # Log some text
    rr.log("text_log", rr.TextLog("This is a sample log message from the Python script."))

    print("Done! Check the Rerun viewer.")

if __name__ == "__main__":
    main()
