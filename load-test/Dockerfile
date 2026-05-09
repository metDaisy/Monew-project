FROM grafana/xk6:1.4 AS builder

RUN xk6 build v1.7.1 \
    --with github.com/grafana/xk6-sql \
    --with github.com/grafana/xk6-sql-driver-postgres \
    --with github.com/grafana/xk6-faker \
    --output /tmp/k6

FROM alpine:3.19
RUN apk add --no-cache ca-certificates
WORKDIR /app

COPY --from=builder /tmp/k6 /usr/bin/k6

ENTRYPOINT ["tail", "-f", "/dev/null"]
