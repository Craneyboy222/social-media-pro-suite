/* Common types */

/**
 * Represents a paginated request.
 */
export interface Pagination {
  page: number;
  pageSize: number;
}

/**
 * Represents a standard API response with pagination.
 */
export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}
