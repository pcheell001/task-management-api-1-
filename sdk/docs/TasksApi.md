# task_management_sdk.TasksApi

All URIs are relative to *http://localhost:3000/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**create_task**](TasksApi.md#create_task) | **POST** /tasks | Create a task
[**delete_task**](TasksApi.md#delete_task) | **DELETE** /tasks/{id} | Delete task
[**get_task**](TasksApi.md#get_task) | **GET** /tasks/{id} | Get task
[**list_tasks**](TasksApi.md#list_tasks) | **GET** /tasks | List tasks
[**update_task**](TasksApi.md#update_task) | **PUT** /tasks/{id} | Update task


# **create_task**
> Task create_task(task_create)

Create a task

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.task import Task
from task_management_sdk.models.task_create import TaskCreate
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
    api_instance = task_management_sdk.TasksApi(api_client)
    task_create = {"projectId":1,"title":"Write OpenAPI spec","priority":"high"} # TaskCreate | 

    try:
        # Create a task
        api_response = api_instance.create_task(task_create)
        print("The response of TasksApi->create_task:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->create_task: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **task_create** | [**TaskCreate**](TaskCreate.md)|  | 

### Return type

[**Task**](Task.md)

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

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **delete_task**
> delete_task(id)

Delete task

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
    api_instance = task_management_sdk.TasksApi(api_client)
    id = 56 # int | 

    try:
        # Delete task
        api_instance.delete_task(id)
    except Exception as e:
        print("Exception when calling TasksApi->delete_task: %s\n" % e)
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

# **get_task**
> Task get_task(id)

Get task

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.task import Task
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
    api_instance = task_management_sdk.TasksApi(api_client)
    id = 56 # int | 

    try:
        # Get task
        api_response = api_instance.get_task(id)
        print("The response of TasksApi->get_task:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->get_task: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **int**|  | 

### Return type

[**Task**](Task.md)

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

# **list_tasks**
> List[Task] list_tasks(status=status)

List tasks

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.task import Task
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
    api_instance = task_management_sdk.TasksApi(api_client)
    status = 'status_example' # str |  (optional)

    try:
        # List tasks
        api_response = api_instance.list_tasks(status=status)
        print("The response of TasksApi->list_tasks:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->list_tasks: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **status** | **str**|  | [optional] 

### Return type

[**List[Task]**](Task.md)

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

# **update_task**
> update_task(id, task_create)

Update task

### Example

* Bearer (JWT) Authentication (BearerAuth):

```python
import task_management_sdk
from task_management_sdk.models.task_create import TaskCreate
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
    api_instance = task_management_sdk.TasksApi(api_client)
    id = 56 # int | 
    task_create = task_management_sdk.TaskCreate() # TaskCreate | 

    try:
        # Update task
        api_instance.update_task(id, task_create)
    except Exception as e:
        print("Exception when calling TasksApi->update_task: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **int**|  | 
 **task_create** | [**TaskCreate**](TaskCreate.md)|  | 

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

