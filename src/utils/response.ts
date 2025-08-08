export function createSuccessResponse(data: any, message: string = 'Success') {
  return {
    status: 'success',
    message,
    data
  };
}

export function createErrorResponse(error: any, message: string = 'An error occurred') {
  return {
    status: 'error',
    message,
    error
  };
}