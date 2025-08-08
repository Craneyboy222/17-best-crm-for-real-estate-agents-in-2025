export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type DatabaseError = {
  message: string;
  code: string;
  detail?: string;
};