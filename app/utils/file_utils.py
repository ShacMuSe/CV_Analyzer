import os

def ensure_upload_folder_exists(folder_name):

    if not os.path.exists(folder_name):
        os.makedirs(folder_name)