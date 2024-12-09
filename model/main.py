import cv2
import numpy as np
from utils import read_video, save_video
from trackers import Tracker
from team_assigner import TeamAssigner
from player_ball_assigner import PlayerBallAssigner
from camera_movement_estimator import CameraMovementEstimator
from view_transformer import ViewTransformer
from speed_and_distance_estimator import SpeedAndDistanceEstimator
import imageio

def main():
    # READ VIDEO
    hls_url = "http://localhost:8080/hls/4523540f1504cd17100c4835e85b7eefd49911580f8efff0599a8f283be6b9e3.m3u8"
    tracker = Tracker('training/runs/detect/train22/weights/best.pt')
# Intenta capturar el stream
    cap = cv2.VideoCapture(hls_url)
    
    if not cap.isOpened():
        print(f"Failed to open HLS stream: {hls_url}")
        return

    print("Processing HLS stream...")
    
    while True:
        # Leer frame del stream
        ret, video_frames = cap.read()
        if not ret:
            print("Failed to read frame. Stream may have ended.")
            break

        # Mostrar el frame (opcional)
        cv2.imshow("HLS Stream", video_frames)
        print (video_frames.shape)
        tracks = tracker.get_object_tracks(video_frames, read_from_stub=True, stub_path='stubs/track_stubs.pkl')

        # Get object positions
        tracker.add_position_to_tracks(tracks)

        # camera movement estimator
        camera_movement_estimator = CameraMovementEstimator(video_frames[0])
        camera_movement_per_frame = camera_movement_estimator.get_camera_movement(video_frames, read_from_strub=True,stub_path='stubs/camera_movement_stub.pkl')

        camera_movement_estimator.add_adjust_positions_to_tracks(tracks,camera_movement_per_frame)    

        # View Transformer
        view_transformer = ViewTransformer()
        view_transformer.add_transformed_position_to_tracks(tracks)

        # Interpolate ball positions
        tracks['ball'] = tracker.interpolate_ball_positions(tracks['ball'])

        # Speed and distance calculation
        speed_and_distance_estimator = SpeedAndDistanceEstimator()
        speed_and_distance_estimator.add_speed_and_distance_to_tracks(tracks)

        # Assign player teams
        team_assigner = TeamAssigner()
        team_assigner.assign_team_color(video_frames[0], tracks['players'][0])

        for frame_num, player_track in enumerate(tracks['players']):
            for player_id, track in player_track.items():
                team = team_assigner.get_player_team(video_frames[frame_num], track['bbox'], player_id)
                tracks['players'][frame_num][player_id]['team'] = team
                tracks['players'][frame_num][player_id]['team_color'] = team_assigner.team_colors[team]

        # Assign ball possession
        player_assigner = PlayerBallAssigner()
        team_ball_control = []
        for frame_num, player_track in enumerate(tracks['players']):
            ball_bbox = tracks['ball'][frame_num][1]['bbox']
            assigned_player = player_assigner.assign_ball_to_player(player_track, ball_bbox)

            if assigned_player != -1:
                tracks['players'][frame_num][assigned_player]['has_ball'] = True
                team_ball_control.append(tracks['players'][frame_num][assigned_player]['team'])
            else:
                # Last person that had the ball if pass occurs
                if team_ball_control:
                    team_ball_control.append(team_ball_control[-1])
                    

        team_ball_control = np.array(team_ball_control)

        # Draw output
        ## Draw object tracks
        output_video_frames = tracker.draw_annotations(video_frames, tracks, team_ball_control)

        # Draw camera movement
        output_video_frames = camera_movement_estimator.draw_camera_movement(output_video_frames, camera_movement_per_frame)

        # Draw speed and distance estimations
        speed_and_distance_estimator.draw_speed_and_distance(output_video_frames, tracks) 
        


        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()

    '''  
        tracks = tracker.get_object_tracks(video_frames, read_from_stub=True, stub_path='stubs/track_stubs.pkl')

        # Get object positions
        tracker.add_position_to_tracks(tracks)

        # camera movement estimator
        camera_movement_estimator = CameraMovementEstimator(video_frames[0])
        camera_movement_per_frame = camera_movement_estimator.get_camera_movement(video_frames, read_from_strub=True,stub_path='stubs/camera_movement_stub.pkl')

        camera_movement_estimator.add_adjust_positions_to_tracks(tracks,camera_movement_per_frame)    

        # View Transformer
        view_transformer = ViewTransformer()
        view_transformer.add_transformed_position_to_tracks(tracks)

        # Interpolate ball positions
        tracks['ball'] = tracker.interpolate_ball_positions(tracks['ball'])

        # Speed and distance calculation
        speed_and_distance_estimator = SpeedAndDistanceEstimator()
        speed_and_distance_estimator.add_speed_and_distance_to_tracks(tracks)

        # Assign player teams
        team_assigner = TeamAssigner()
        team_assigner.assign_team_color(video_frames[0], tracks['players'][0])

        for frame_num, player_track in enumerate(tracks['players']):
            for player_id, track in player_track.items():
                team = team_assigner.get_player_team(video_frames[frame_num], track['bbox'], player_id)
                tracks['players'][frame_num][player_id]['team'] = team
                tracks['players'][frame_num][player_id]['team_color'] = team_assigner.team_colors[team]

        # Assign ball possession
        player_assigner = PlayerBallAssigner()
        team_ball_control = []
        for frame_num, player_track in enumerate(tracks['players']):
            ball_bbox = tracks['ball'][frame_num][1]['bbox']
            assigned_player = player_assigner.assign_ball_to_player(player_track, ball_bbox)

            if assigned_player != -1:
                tracks['players'][frame_num][assigned_player]['has_ball'] = True
                team_ball_control.append(tracks['players'][frame_num][assigned_player]['team'])
            else:
                # Last person that had the ball if pass occurs
                if team_ball_control:
                    team_ball_control.append(team_ball_control[-1])
                    

        team_ball_control = np.array(team_ball_control)

        # Draw output
        ## Draw object tracks
        output_video_frames = tracker.draw_annotations(video_frames, tracks, team_ball_control)

        # Draw camera movement
        output_video_frames = camera_movement_estimator.draw_camera_movement(output_video_frames, camera_movement_per_frame)

        # Draw speed and distance estimations
        speed_and_distance_estimator.draw_speed_and_distance(output_video_frames, tracks)            
        '''
        # Presiona 'q' para salir
    #if cv2.waitKey(1) & 0xFF == ord('q'):
        #break

    # Libera el stream y cierra ventanas
        #cap.release()
       # cv2.destroyAllWindows()
#User = 4523540f1504cd17100c4835e85b7eefd49911580f8efff0599a8f283be6b9e3 and key = fbe255e5-bb90-4df0-8e7a-8dce6be51470

# URL del stream HLS


#video_frames = read_video('input_videos/08fd33_4.mp4')



    # Save video
    #save_video(output_video_frames, 'output_videos/output.avi')



if __name__ == '__main__':
    main()