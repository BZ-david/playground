# API Hooks

## REST QUERY HOOKS

```
const { data } = useAppQuery({ url: '/users', queryKey: ['users'] });
```

## REST MUTATION HOOKS

```
const mutate = useAppMutate({ url: '/users', method: 'POST', useDefaultToast: false });
```

## GraphQL Query:

```

const { data } = useGqlQuery({
  query: `query GetUsers { users { id name } }`,
  queryKey: ['users'],
});
```

## GraphQL Mutation:

```
const mutate = useGqlMutate({
  mutation: `mutation CreateUser($name: String!) { createUser(name: $name) { id } }`,
  keys: ['users'],
});
```
