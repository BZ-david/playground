import { ClientError, GraphQLClient } from "graphql-request";
import i18n from "~/i18n";
import { getValue } from "~/utils/appStorage";
import { clientToken } from "~/utils/constants";

const endpoint = import.meta.env.VITE_GRAPHQL_URL;
export const client = new GraphQLClient(endpoint);

interface GqlRequestOptions {
  useToken?: boolean;
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

export interface NormalizedGraphQLError {
  message: string;
  code?: string | number;
  path?: readonly string[];
}

export interface GraphQLErrorAggregate extends Error {
  errors: NormalizedGraphQLError[];
}

export async function gqlRequest<T = unknown>(
  query: string,
  variables?: Record<string, unknown>,
  options?: GqlRequestOptions
): Promise<T> {
  const token =
    options?.useToken === false ? null : getValue<string>(clientToken);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Lang": i18n.language,
    ...(options?.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    return await client.request<T>(query, variables as object, headers);
  } catch (err) {
    if (err instanceof ClientError) {
      const normalized: NormalizedGraphQLError[] = (
        err.response.errors || []
      ).map((e) => {
        let code: string | number | undefined;
        if (
          e.extensions &&
          typeof e.extensions === "object" &&
          "code" in e.extensions
        ) {
          code = (e.extensions as Record<string, unknown>).code as
            | string
            | number
            | undefined;
        }
        return {
          message: e.message,
          code,
          path: e.path,
        };
      });
      const aggregate: GraphQLErrorAggregate = Object.assign(
        new Error(normalized[0]?.message || "GraphQL Error"),
        {
          errors: normalized,
        }
      );
      throw aggregate;
    }
    throw err;
  }
}
