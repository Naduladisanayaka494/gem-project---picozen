#!/bin/bash

STORE_ID=584f27d8e533453f8699c6fcf69d4174

# Define an array
vars=(
"CLERK_PUBLISHABLE_KEY",
"CLERK_SECRET_KEY",
"CLERK_WEBHOOK_SIGNING_KEY_KEY",
"TYPESENSE_API_KEY"
)

# Loop through values
for var in "${vars[@]}"; do
  echo "SecretName: $var"
  wrangler secrets-store secret create $STORE_ID --name $var --scopes workers
done
