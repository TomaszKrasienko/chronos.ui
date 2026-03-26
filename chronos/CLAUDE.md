# Chronos - Aplikacja do śledzenia czasu pracy

## Opis projektu
Aplikacja webowa do rejestrowania i przeglądania godzin pracy w podziale na projekty.
Wspiera role pracownika, managera oraz tryb administratora.

## Stack technologiczny
- **React 18** + **TypeScript**
- **Vite** - build tool
- **Tailwind CSS v4** - stylowanie
- **React Router v6** - nawigacja
- **React Context** - zarządzanie stanem globalnym

## Architektura
Projekt wykorzystuje **Feature-based Architecture** - organizacja kodu według funkcjonalności biznesowych, nie warstw technicznych.

### Zalety
- Łatwiejsza nawigacja po kodzie
- Lepsza separacja odpowiedzialności
- Prostsze skalowanie i dodawanie nowych funkcjonalności
- Każda feature jest samodzielna (własne typy, dane, komponenty)

## Schemat kolorów
- **Czarny**: `#000000` (tło główne - dark-900)
- **Ciemne szarości**: `#0d0d0d`, `#1a1a1a`, `#2a2a2a`, `#3a3a3a` (dark-800 do dark-500)
- **Szary stalowy**: `#94A3B8` (teksty pomocnicze - steel)
- **Akcent błękitny**: `#72cbf2` (przyciski, akcenty - primary)
- Zdefiniowane w `src/index.css` jako custom colors w `@theme`

## Struktura projektu
```
src/
├── features/
│   ├── auth/                    # Autoryzacja / wybór użytkownika
│   │   ├── components/
│   │   │   └── UserSelect.tsx
│   │   ├── data/
│   │   │   └── users.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts             # Public API feature'a
│   │
│   ├── timesheet/               # Rejestracja godzin pracy
│   │   ├── components/
│   │   │   ├── WorkSummary.tsx
│   │   │   └── AddHoursModal.tsx
│   │   ├── data/
│   │   │   ├── projects.ts
│   │   │   └── workEntries.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── approvals/               # Akceptacja timesheetów (manager)
│   │   ├── components/
│   │   │   ├── TimesheetApprovals.tsx
│   │   │   └── RejectionModal.tsx
│   │   └── index.ts
│   │
│   ├── contracts/               # Zarządzanie kontraktami (admin)
│   │   ├── components/
│   │   │   └── ContractsView.tsx
│   │   ├── data/
│   │   │   └── contracts.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   └── shared/                  # Współdzielone elementy
│       ├── components/
│       │   ├── Button.tsx
│       │   ├── Layout.tsx
│       │   └── BurgerMenu.tsx
│       ├── context/
│       │   └── AppContext.tsx
│       └── index.ts
│
├── App.tsx                      # Routing
├── main.tsx                     # Entry point
└── index.css                    # Tailwind + custom colors
```

## Routing
- `/` - Ekran wyboru użytkownika
- `/summary` - Podsumowanie pracy zalogowanego użytkownika
- `/approvals` - Akceptacja timesheetów (tylko dla managerów)
- `/contracts` - Przegląd kontraktów (tylko tryb administratora)

## Role i uprawnienia
| Rola | Opis | Dostęp |
|------|------|--------|
| **Pracownik** | Podstawowy użytkownik | Moje godziny |
| **Manager** | `isManager: true` | + Akceptacja timesheetów |
| **Administrator** | Tryb włączany w menu | + Kontrakty |

## Typy danych

### User (auth)
```typescript
interface User {
  id: string;
  name: string;
  isManager: boolean;
  managerId?: string;
}
```

### WorkEntry (timesheet)
```typescript
type TimesheetStatus = 'pending' | 'approved' | 'rejected';

interface WorkEntry {
  id: string;
  userId: string;
  projectId: string;
  hours: number;
  comment?: string;
  date: string;
  status: TimesheetStatus;
  rejectionReason?: string;
}
```

### Contract (contracts)
```typescript
type ContractType = 'employment' | 'b2b' | 'mandate';

interface Contract {
  id: string;
  userId: string;
  type: ContractType;
  startDate: string;
  endDate?: string;
  hourlyRate?: number;
  monthlySalary?: number;
  position: string;
}
```

## Importowanie z features
Każda feature eksportuje publiczne API przez `index.ts`:

```typescript
// Import z feature
import { UserSelect } from './features/auth';
import { WorkSummary, projects } from './features/timesheet';
import { useApp, Button, Layout } from './features/shared';
```

## Komendy
```bash
npm run dev      # Uruchom serwer deweloperski
npm run build    # Zbuduj produkcję
npm run preview  # Podgląd buildu produkcyjnego
```

## Uwagi do rozwoju
- Stan przechowywany w React Context (`features/shared/context`)
- Import typów wymaga `import type` (włączone `verbatimModuleSyntax`)
- Custom colors używają składni Tailwind v4 `@theme { --color-nazwa: wartość }`
- Manager widzi tylko timesheety użytkowników z `managerId` równym jego `id`
- Nowe funkcjonalności dodawaj jako osobne features w `src/features/`
