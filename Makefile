IMAGE    := joanfont/fita
TAG      ?= latest
FULL     := $(IMAGE):$(TAG)
ENV_FILE := .env.production

# ---------------------------------------------------------------------------
# Build args — every non-blank, non-comment line in .env.production becomes
# a --build-arg KEY=VALUE flag passed to docker build.
# ---------------------------------------------------------------------------
BUILD_ARGS := $(shell \
  [ -f $(ENV_FILE) ] && \
  grep -v '^\s*\#' $(ENV_FILE) | grep -v '^\s*$$' | sed 's/^/--build-arg /' | tr '\n' ' ')

.PHONY: help build push release

help: ## Show available targets
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
	  awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

build: ## Build Docker image (reads .env.production for build args)
	@echo "→ Building $(FULL) …"
	@[ -f $(ENV_FILE) ] || (echo "⚠  $(ENV_FILE) not found — no build args injected"; true)
	docker build $(BUILD_ARGS) -t $(FULL) .

push: ## Push image to Docker Hub
	@echo "→ Pushing $(FULL) …"
	docker push $(FULL)

release: build push ## Build then push (default tag: latest)
