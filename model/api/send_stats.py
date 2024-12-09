import requests
import json

def send_statistics_to_backend (stats, backend_url = 'http://localhost:3000/api/friendlymatch/updateStats/13'):
    """
    Envía estadísticas al backend mediante un POST request.
    
    :param backend_url: URL del endpoint del backend.
    :param stats: Diccionario con las estadísticas a enviar.
    :return: Tupla con el código de estado y texto de la respuesta.
    """
    try:
        headers = {'Content-Type': 'application/json'}
        response = requests.post(backend_url, json=stats, headers=headers)
        
        # Opcional: Log del resultado
        if response.status_code == 200:
            print(f"Data sent successfully: {response.json()}")
        else:
            print(f"Error: {response.status_code} - {response.text}")

        return response.status_code, response.text
    except requests.exceptions.RequestException as e:
        print(f"Failed to send data: {e}")
        return None, str(e)