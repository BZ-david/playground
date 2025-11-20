PKG ?= pnpm

dev: ## Run $(PKG) dev
	$(PKG) dev

build: ## Run $(PKG) build
	$(PKG) build:ci

preview: ## Build and preview the app
	$(PKG) build && $(PKG) preview

setup: ## Install deps, generate icons, and run dev server
	$(PKG) i && $(PKG) generate:icons && $(PKG) dev

test: ## Run tests in watch mode
	$(PKG) test

test-ui: ## Run tests in UI mode
	$(PKG) test:ui

test-ci: ## Run tests once (CI mode)
	$(PKG) test:ci

icon: ## Generate icons
	$(PKG) generate:icons

routes: ## Generate routes
	$(PKG) generate:routes

commit: ## Run lazyCommit.sh script
	@if [ -z "$(msg)" ]; then \
		./scripts/lazyCommit.sh; \
	else \
		./scripts/lazyCommit.sh "$(msg)"; \
	fi

permit: ## Make scripts executable
	chmod +x ./scripts/lazyCommit.sh
	chmod +x ./scripts/git-checks.sh
	chmod +x ./.husky/pre-commit
	chmod +x ./.husky/pre-push

help: ## Show this help message
	@echo "Available make commands:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-12s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

.PHONY: dev build preview setup icon routes commit help test test-ci test-ui permit
.DEFAULT_GOAL := help
