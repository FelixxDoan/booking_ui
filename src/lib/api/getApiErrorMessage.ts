export const getApiErrorMessage = (error: unknown) => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const axiosError = error as {
      response?: {
        data?: {
          message?: string;
          errors?: { path?: string; message?: string }[];
        };
      };
    };

    const firstValidationError = axiosError.response?.data?.errors?.[0];

    if (firstValidationError) {
      return firstValidationError.path
        ? `${firstValidationError.path}: ${firstValidationError.message}`
        : firstValidationError.message || "Validation failed";
    }

    return axiosError.response?.data?.message || "Something went wrong";
  }

  return "Something went wrong";
};