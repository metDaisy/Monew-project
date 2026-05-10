FROM grafana/xk6:1.4 AS builder

RUN xk6 build v1.7.1 \
    --with github.com/grafana/xk6-sql \
    --with github.com/grafana/xk6-sql-driver-postgres \
    --output /tmp/k6

FROM alpine:3.19
RUN apk add --no-cache ca-certificates
WORKDIR /app

COPY --from=builder /tmp/k6 /usr/bin/k6

ENTRYPOINT ["k6", "run"]

# docker run --rm -it -v "%cd%":/app monew-k6 scripts/load-test.ts
