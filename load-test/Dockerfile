FROM grafana/xk6:1.4 AS builder
RUN xk6 build v1.7.1 \
    --with github.com/grafana/xk6-sql \
    --with github.com/grafana/xk6-sql-driver-postgres \
    --output /tmp/k6

FROM alpine:3.19

RUN apk add --no-cache ca-certificates nodejs npm bash

RUN npm install -g esbuild

WORKDIR /app

COPY --from=builder /tmp/k6 /usr/bin/k6

COPY entrypoint.sh /usr/bin/entrypoint.sh
RUN chmod +x /usr/bin/entrypoint.sh

ENTRYPOINT ["/usr/bin/entrypoint.sh"]
