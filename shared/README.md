# Shared Package

This directory contains shared TypeScript types and utilities used across all microservices in the Ad Targeting Engine monorepo.

## Contents
- `types/`: Common interfaces and data models (UserEvent, UserProfile, AdCampaign, etc.)
- `utils/`: Reusable utilities (logger, error classes, etc.)

## Usage
Import types and utilities in your service code:

```ts
import { UserEvent } from '../../shared/types';
import logger from '../../shared/utils/logger';
```

Keep all shared logic here to ensure consistency and reduce duplication. 