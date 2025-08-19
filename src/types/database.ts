export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export interface DatabaseClient {
  query: (text: string, params?: any[]) => Promise<QueryResult<any>>;
  release: () => void;
}
