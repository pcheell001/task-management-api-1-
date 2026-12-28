# Installation

## How the SDK was generated
```bash
openapi-generator-cli generate -i openapi.yaml -g python -o sdk --package-name task_management_sdk
```

## Requirements
- Python 3.9+
- pip

## Install
```bash
cd sdk
pip install -e .
```

## Basic usage
```python
from task_management_sdk import Configuration, ApiClient
from task_management_sdk.api import ProjectsApi
from task_management_sdk.models import ProjectCreate

config = Configuration(host="http://localhost:3000/v1")
with ApiClient(config) as client:
    api = ProjectsApi(client)
    project = api.create_project(ProjectCreate(name="My First Project"))
    print(project.id)
```