# task_management_sdk.ProjectsApi

All URIs are relative to *http://localhost:3000/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**create_project**](ProjectsApi.md#create_project) | **POST** /projects | Create a project
[**delete_project**](ProjectsApi.md#delete_project) | **DELETE** /projects/{id} | Delete project
[**get_project**](ProjectsApi.md#get_project) | **GET** /projects/{id} | Get project
[**list_projects**](ProjectsApi.md#list_projects) | **GET** /projects | List projects
[**update_project**](ProjectsApi.md#update_project) | **PUT** /projects/{id} | Update project


# **create_project**
> Project create_project(project_create)

Create a project

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.project import Project
from task_management_sdk.models.project_create import ProjectCreate
from task_management_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000/v1
# See configuration.py for a list of all supported configuration parameters.
configuration = task_management_sdk.Configuration(
    host = "http://localhost:3000/v1"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure Bearer authorization (JWT): BearerAuth
configuration = task_management_sdk.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with task_management_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = task_management_sdk.ProjectsApi(api_client)
    project_create = {"name":"Semester Project","description":"University task tracker"} # ProjectCreate | 

    try:
        # Create a project
        api_response = api_instance.create_project(project_create)
        print("The response of ProjectsApi->create_project:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ProjectsApi->create_project: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **project_create** | [**ProjectCreate**](ProjectCreate.md)|  | 

### Return type

[**Project**](Project.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Invalid input |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **delete_project**
> delete_project(id)

Delete project

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000/v1
# See configuration.py for a list of all supported configuration parameters.
configuration = task_management_sdk.Configuration(
    host = "http://localhost:3000/v1"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure Bearer authorization (JWT): BearerAuth
configuration = task_management_sdk.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with task_management_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = task_management_sdk.ProjectsApi(api_client)
    id = 56 # int | 

    try:
        # Delete project
        api_instance.delete_project(id)
    except Exception as e:
        print("Exception when calling ProjectsApi->delete_project: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **int**|  | 

### Return type

void (empty response body)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | Deleted |  -  |
**404** | Not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **get_project**
> Project get_project(id)

Get project

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.project import Project
from task_management_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000/v1
# See configuration.py for a list of all supported configuration parameters.
configuration = task_management_sdk.Configuration(
    host = "http://localhost:3000/v1"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure Bearer authorization (JWT): BearerAuth
configuration = task_management_sdk.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with task_management_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = task_management_sdk.ProjectsApi(api_client)
    id = 56 # int | 

    try:
        # Get project
        api_response = api_instance.get_project(id)
        print("The response of ProjectsApi->get_project:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ProjectsApi->get_project: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **int**|  | 

### Return type

[**Project**](Project.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**404** | Not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_projects**
> List[Project] list_projects()

List projects

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.project import Project
from task_management_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000/v1
# See configuration.py for a list of all supported configuration parameters.
configuration = task_management_sdk.Configuration(
    host = "http://localhost:3000/v1"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure Bearer authorization (JWT): BearerAuth
configuration = task_management_sdk.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with task_management_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = task_management_sdk.ProjectsApi(api_client)

    try:
        # List projects
        api_response = api_instance.list_projects()
        print("The response of ProjectsApi->list_projects:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ProjectsApi->list_projects: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[Project]**](Project.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **update_project**
> update_project(id, project_create)

Update project

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.project_create import ProjectCreate
from task_management_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000/v1
# See configuration.py for a list of all supported configuration parameters.
configuration = task_management_sdk.Configuration(
    host = "http://localhost:3000/v1"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure Bearer authorization (JWT): BearerAuth
configuration = task_management_sdk.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with task_management_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = task_management_sdk.ProjectsApi(api_client)
    id = 56 # int | 
    project_create = task_management_sdk.ProjectCreate() # ProjectCreate | 

    try:
        # Update project
        api_instance.update_project(id, project_create)
    except Exception as e:
        print("Exception when calling ProjectsApi->update_project: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **int**|  | 
 **project_create** | [**ProjectCreate**](ProjectCreate.md)|  | 

### Return type

void (empty response body)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Updated |  -  |
**404** | Not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

