from utils import read_video, save_video
from trackers import Tracker
import cv2

def main():
    # READ VIDEO
    video_frames = read_video('input_videos/08fd33_4.mp4')

    # Init tracker
    tracker = Tracker('training/runs/detect/train22/weights/best.pt')

    tracks = tracker.get_object_tracks(video_frames, read_from_stub=True, stub_path='stubs/track_stubs.pkl')

    # Draw output
    ## Draw object tracks
    output_video_frames = tracker.draw_annotations(video_frames, tracks)

    # Save video
    save_video(output_video_frames, 'output_videos/output.avi')

if __name__ == '__main__':
    main()