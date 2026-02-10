export type ApplicationError = {
  type: "conflict" | "not_found";
  message?: string;
};
