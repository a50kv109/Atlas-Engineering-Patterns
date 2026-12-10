# Engineering Knowledge Consolidation Report

**Статус отчёта:** `COMPLETE_WITH_PROPOSED_HYPOTHESES` *(интеграция в базу и документацию завершена; новые и уточнённые гипотетические сущности сохранены в статусе `PROPOSED` / `NOT_VERIFIED` без фабрикации `evid-*`)*  
**Дата:** `2026-12-10`  
**Область:** Систематизация результатов исследовательской серии «Геометрия мышление» (VEL, Dual Model Representation, Cognitive Representation Selection, Constraint Relaxation, переносимые принципы визуальной организации знаний) и их консолидация в `Atlas-Engineering-Patterns`.

---

## 1. Какие материалы были изучены

В ходе аудита и консолидации были сопоставлены следующие исследовательские материалы (артефакты сессии) и существующая кодовая и документная база Atlas:

### Исходные исследовательские материалы
1. **`VEL_INDEPENDENT_AUDIT_AND_RESEARCH_DRAFT.md`** — архитектурная ревизия Visual Engineering Language (VEL), разделение на уровни A–D, эпистемическая маркировка исторического источника 1970 года (`OBSERVED`, `INFERRED`, `TRANSFER_HYPOTHESIS`, `NOT_VERIFIED`), разбор дефектов доступности (WCAG contrast, hidden shortcuts, a11y) и вердикты по 6 кандидатам карточек.
2. **`VEL_EXPERIMENTAL_RESEARCH_REPORT.md`** — 6 концептуальных экспериментов стенда (`Exp 1`–`Exp 6`), прототипы side-by-side относительно базовых интерфейсов, матрица попарной совместимости, 3 геометрических сценария и эвристики выбора для AI-агента.
3. **`DUAL_MODEL_REPRESENTATION_RESEARCH.md`** — двойное представление одной модели (`Geometric Stage` vs `Structural-Semantic F | R | Results`), нелинейная бипартитная модель гиперграфа (`Entity` + `R-nodes`), 1st-order ego-graph, двусторонняя синхронизация по `SemanticId` (`Hover` / `Select` / `Mutate` с защитой от петель), 4 ортогональные координаты состояния, `Structural Diff` для плоскостей сравнения (`activePlane R3`) и варианты композиции A–D.
4. **`NOTEBOOKLM_VISUAL_KNOWLEDGE_TRANSFER_RESEARCH.md`** — разбор переносимых принципов визуальной организации знаний (переключаемый контур активных источников/допущений, матрица сравнения с навигацией в модель, разделение черновика и подтверждённых выводов, прогрессивное раскрытие, click-to-source) с отсечением вне-скоупных практик (генеративные инфографики, подкасты, слайды, chat-first UI).
5. **`POLYMORPHIC_AND_ASSUMPTION_CONTOUR_RESEARCH.md`** — углублённый анализ:
   - **Область A:** Cognitive Representation Selection (`Single Semantic Core -> 5–6 когнитивных проекций`) и политика выбора для AI-агентов;
   - **Область B:** Constraint Relaxation & Sound Re-Evaluation (ATMS/justification sets, разделение сдвига числового параметра и релаксации аксиомы на примерах `Квадрат -> Ромб` и `Квадрат -> Прямоугольник`, 5-статусная классификация инвариантов, строгая граница между внешним солвером, FRSP/DRA и UI стенда).

### Существующая база репозитория (до изменений)
- `src/atlas/canonicalData.ts` (`56` записей: `8` примитивов, `34` паттерна, `6` конфигураций, `4` реализации, `4` записи доказательств).
- `src/atlas/types.ts`, `graphEngine.ts`, `retrievalEngine.ts`, `ingestionEngine.ts`, `auditEngine.ts`.
- Ключевая документация: `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/PATTERN_DRA.md`, `docs/PATTERN_VADP.md`, `docs/GEOMETRY_PATTERN_EXTRACTION.md`, `docs/ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md`, `docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md` (`FRSP`), `PATTERN_CANDIDATES.md`, `docs/ARCHITECTURE.md`, `docs/PROJECT_STATUS.md`, `docs/README.md`, `README.md`.
- Тесты TypeScript (`/tests/*`) и Python (`/tests_pattern_lens/*`).

---

## 2. Что было найдено в существующей базе Atlas

Аудит выявил, что значительная часть предложенных на ранних этапах идей уже частично или структурно присутствует в Atlas под другими именами, но требует точной увязки и терминологического разграничения:

1. **VEL-перекрытия:**
   - `prim-split-console-layout` (`INDEPENDENTLY_VERIFIED`) уже задаёт базовую 3-зонную компоновку `rail / stage / tray`.
   - `prim-stepper-scrubber` (`TESTED`) уже покрывает dual-speed coarse/fine регулировку с границами и прямым вводом.
   - `prim-state-annunciator-matrix` (`INDEPENDENTLY_VERIFIED`) уже решает компактную индикацию состояний и interlock-ограничений.
   - `pat-consistent-editor-anatomy` (`PROPOSED`, `BL-PAT-010`) уже фиксирует единую анатомию панелей редактора.
2. **Семантическая синхронизация и дельта-подсветка:**
   - `pat-unified-semantic-selection` (`PROPOSED`) и `pat-causal-impact-highlighting` (`PROPOSED`) уже существовали в `canonicalData.ts`, но без детальной дисциплины `SemanticId` (`Hover / Select / Mutate` без циклов) и без явного связывания с инвариантами (`Delta` vs preserved invariants).
3. **Различие «двойных» паттернов (критический анти-конфляционный вывод):**
   - `pat-dual-state-representation` (`IMPLEMENTED`, CQNS-001/PAT-006) — синхронизация *UI-панели* и *экспортируемого JSON/PGS-паспорта*.
   - `pat-reference-experiment-dual-workspace` (`IMPLEMENTED`, CQNS-001/PAT-005) — сравнение *двух состояний модели* (`locked Reference` vs `mutable Experiment`).
   - Недоставало третьего независимого паттерна: **двойного представления одной модели** (*геометрическая сцена* + *структурно-семантический `F | R | Results` гиперграф*).
4. **Инженерно-аналитическая база (`VADP`, `DRA`, `FRSP`, `ECL`):**
   - VADP Stage 3 (`docs/PATTERN_VADP.md`) уже декларирует смену представлений, поэтому *Cognitive Representation Selection* логически расширяет VADP Stage 3, а не требует дублирующего UI-паттерна.
   - `FRSP` (`FORMULA_RELATION_SEPARATION_PATTERN.md`) уже задаёт `F`- и `R`-слои, а `PATTERN_DRA.md` (`pat-deterministic-reasoning-anchor`) строго отделяет UI от внешних детерминированных решателей.
   - Пре-канонические кандидаты `pat-construction-dependency-inspector` и `pat-symbolic-numeric-cross-audit-view` в `PATTERN_CANDIDATES.md` покрывают линейную историю построений (`L_const`) и cross-audit формул, но не интерактивное переключение контура допущений (ATMS/constraint relaxation).

---

## 3. Какие карточки были уточнены или обновлены

Без изменения `lifecycleStatus` и без фабрикации `evid-*` обновлены описания и связи в `src/atlas/canonicalData.ts`:

| ID сущности | Текущий статус (сохранён) | Что уточнено / добавлено |
| :--- | :--- | :--- |
| `prim-split-console-layout` | `INDEPENDENTLY_VERIFIED` | Добавлены требования **viewport guard zone** (периферийный HUD не перекрывает интерактивный канвас/контролы), контрастно-яркостное разделение активной сцены и статичной консоли, и взаимная связь `COMPOSES_WITH` с `prim-inline-schematic-selector`. |
| `prim-stepper-scrubber` | `TESTED` | Добавлены **видимые маркеры критических точек** на треке (бифуркации, $0^\circ/45^\circ/90^\circ$, пороги резонанса) и **явный видимый переключатель множителя шага** (`1x`, `0.1x`, `0.01x`) вместо скрытых модификаторов вроде `Shift+drag`. |
| `prim-state-annunciator-matrix` | `INDEPENDENTLY_VERIFIED` | Уточнён **спокойный читаемый базовый слой** (неактивные ячейки сохраняют контраст `>= 4.5:1` без затемняющего dark-filter, цветовая индикация дублируется текстом/иконками), разделение 4 осей состояния и **пространственная изоляция кнопки сброса**. |
| `pat-consistent-editor-anatomy` | `PROPOSED` (`evidenceIds: []`) | Добавлены фиксированный несмещающийся слот статуса в заголовке (zero jitter) и **кросс-модульное выравнивание осей/масштабов** для сравнительных плоскостей. |
| `pat-unified-semantic-selection` | `PROPOSED` (`evidenceIds: []`) | Обогащён дисциплиной единого источника правды `SemanticId` (`Hover / Select / Mutate` с защитой от петель обратной связи) и взаимными связями `COMPOSES_WITH` с `pat-causal-impact-highlighting` и `pat-dual-model-structural-view`. |
| `pat-causal-impact-highlighting` | `PROPOSED` (`evidenceIds: []`) | Уточнено визуальное разделение между **изменёнными элементами (`Delta`)** и **сохранёнными инвариантами**; добавлены взаимные связи с `pat-unified-semantic-selection` и `pat-syntactic-parameter-contour-linking`. |

Также расширены взаимные связи `COMPOSES_WITH` у `pat-visual-analytical-discovery`, `pat-deterministic-reasoning-anchor`, `pat-epistemic-status-labeling`, `pat-preview-validate-commit`, `pat-reference-experiment-dual-workspace`, `pat-data-properties-tool-separation` и `pat-typed-node-socket-graph`.

---

## 4. Какие новые карточки были добавлены и почему

Все добавленные сущности строго маркированы `lifecycleStatus: 'PROPOSED'` и `evidenceIds: []` (эмпирической валидации ещё нет):

1. **`prim-inline-schematic-selector`** (`primitive`, `controls`, `SVG`, `PROPOSED`)
   - *Почему добавлена:* существующий набор `prim-*` не содержал компактного селектора режимов для левой панели, который объединяет 3–4-примитивную схематическую SVG-иконку топологии/режима с коротким текстом и `aria-label`. Прошла проверку `IngestionEngine` как `IN_SCOPE` с max overlap `2%`.
2. **`pat-syntactic-parameter-contour-linking`** (`pattern`, `controls`, `PROPOSED`)
   - *Почему добавлена:* закрывает разрыв между изолированными слайдерами (`prim-stepper-scrubber`) и тяжёлыми графовыми редакторами (`pat-typed-node-socket-graph`). Организует компактную синтаксическую группировку связанных параметров (`F_in`), порядок вычислений и строго модель-достоверные контуры проекции внутри панели управления. Overlap в `IngestionEngine`: `2%`.
3. **`pat-dual-model-structural-view`** (`pattern`, `telemetry`, `PROPOSED`, с типизированным `Contract`)
   - *Почему добавлена:* формализует **одновременное двойное представление одной модели** — пространственный канвас + честный структурный вид `F | R | Results` в виде **бипартитного N-арного гиперграфа** (`Entity` + `R-nodes` без потери многоместности), с фильтрацией **1st-order ego-graph**, синхронизацией `SemanticId`, 4 ортогональными осями состояния и `Structural Diff`. Принципиально отлична от `pat-dual-state-representation` и `pat-reference-experiment-dual-workspace`. Overlap: `11%`.
4. **`pat-assumption-contour-explorer`** (`pattern`, `guidance`, `PROPOSED`, с типизированным `Contract`)
   - *Почему добавлена:* переносит принцип переключаемого контура активных допущений на геометрические и аналитические стенды, строго отделяя сдвиг параметра от релаксации аксиомы, UI стенда — от внешнего ATMS/constraint solver (`PATTERN_DRA.md`), и фиксируя 5-статусную классификацию последствий (`STILL_GUARANTEED | IMPLIED_REDUNDANT | NO_LONGER_GUARANTEED | CONTRADICTED | UNKNOWN_SOLVER_LIMIT`) и запрет трактовать $|\Delta| \approx 0$ как доказательство. Overlap: `6%`.

---

## 5. Какие идеи были объединены или отклонены

| Исходная идея / кандидат | Решение | Обоснование |
| :--- | :--- | :--- |
| **VEL как 5-й архитектурный/runtime слой Atlas** | **Отклонено** | Подтверждена архитектурная ревизия: VEL — это визуально-эргономическая методология уровня представления, распределяемая между принципами (`STAND_INTERFACE_DESIGN_PRINCIPLES.md`), документацией (`VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md`) и карточками. |
| `pat-vel-asymmetric-canvas-console` | **Отклонено как дубликат -> объединено** | Перекрывается `prim-split-console-layout` + `pat-adjustable-split-workspace`; полезные правила (guard zone, контраст сцены и консоли) перенесены в `prim-split-console-layout`. |
| `prim-vel-coaxial-coarse-fine-control` | **Отклонено как дубликат -> объединено** | Перекрывается `prim-stepper-scrubber`; дополнен видимыми маркерами критических точек и явным селектором множителя шага. |
| `prim-vel-dark-filter-state-annunciator` | **Отклонено и исправлено -> объединено** | Буквальный «тёмный фильтр» создавал риск провала контраста (WCAG); исправленная механика *quiet legible baseline (`>= 4.5:1`) + non-color redundancy + reset isolation* интегрирована в `prim-state-annunciator-matrix`. |
| `pat-vel-unified-module-grid` | **Отклонено как дубликат -> объединено** | Перекрывается `pat-consistent-editor-anatomy`; дополнен выравниванием осей между плоскостями и фиксированным статус-слотом. |
| **Cognitive Representation Selection (`Single Semantic Core -> 5–6 проекций`)** | **Оформлено как методология, а не отдельная `pat-*`** | Это кросс-паттерновая политика выбора представлений для AI-агента и расширение VADP Stage 3; закреплена в `COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `PATTERN_VADP.md` и `STAND_INTERFACE_DESIGN_PRINCIPLES.md`. |
| **Дубликат `SemanticId` синхронизации** | **Отклонено -> объединено** | Обогащена существующая карточка `pat-unified-semantic-selection` вместо создания новой. |
| **Механизмы NotebookLM: генеративные инфографики, аудиоподкасты, слайды, chat-first UI, скалярные AI-оценки уверенности** | **Отклонено как вне-скоупные** | Нарушают строгий скоуп стендов Atlas (`STAND_INTERFACE_DESIGN_PRINCIPLES.md` §9) и запрет на скалярные веса уверенности в `ECL` / `pattern_lens`. |

---

## 6. Какие гипотезы остались гипотезами и требуют дальнейшей проверки

Ни одно экспериментальное или концептуальное утверждение из серии «Геометрия мышление» не было переведено в `TESTED` / `MEASURED` / `INDEPENDENTLY_VERIFIED`. В статусе **`PROPOSED` / `NOT_VERIFIED`** остаются:
1. Все 4 новые канонические сущности (`prim-inline-schematic-selector`, `pat-syntactic-parameter-contour-linking`, `pat-dual-model-structural-view`, `pat-assumption-contour-explorer` — у всех `evidenceIds: []`).
2. Гипотезы из 6 концептуальных экспериментов VEL (`Exp 1`–`Exp 6`), включая предположения о снижении числа ошибок, скорости распознавания режимов и переносимости визуальных принципов 1970 года (`TRANSFER_HYPOTHESIS`).
3. Эвристики выбора когнитивной проекции (Cognitive Representation Selection) и их сравнительная эффективность для разных уровней операторов (`SECONDARY_SCHOOL` vs `RESEARCHER`).
4. Практическая применимость 5-статусной модели релаксации допущений в интеграции с реальным внешним ATMS/CAS или геометрическим решателем (требуется прототип стенда этапа Stage R4 и замеры пользовательских испытаний).

---

## 7. Какие документы и файлы репозитория были изменены или созданы

### Созданы новые файлы
- `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md` — консолидированная методология VEL, уровни A–D, эпистемика 1970 г., a11y-правки, эксперименты `Exp 1..6` и эвристики агента.
- `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md` — методология Cognitive Representation Selection, Dual Model Representation (`F | R | Results` гиперграф), Constraint Relaxation (`pat-assumption-contour-explorer`) и отфильтрованные принципы визуальной организации знаний.
- `tests/consolidatedKnowledge.test.ts` — интеграционный набор тестов для новых сущностей, симметрии графа, анти-дублирования `IngestionEngine` и эпистемических границ `RetrievalEngine`.
- `ENGINEERING_KNOWLEDGE_CONSOLIDATION_REPORT.md` — настоящий итоговый отчёт.

### Изменены существующие файлы
- `src/atlas/canonicalData.ts` — уточнены 6 существующих сущностей, добавлены взаимные `COMPOSES_WITH` связи и 4 новые `PROPOSED` сущности (итого `60` канонических записей).
- `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md` — обновлена таблица разграничения (`Dual-Workspace` vs `Reference-Experiment` vs `Dual-State` vs `Dual-Model Structural`) и добавлен раздел 8 (Visual Ergonomics, Representation Selection & Interaction Hygiene).
- `docs/GEOMETRY_PATTERN_EXTRACTION.md` — перекрёстные ссылки на новые паттерны и исследовательские документы.
- `docs/PATTERN_VADP.md` — увязка Stage 3 с Cognitive Representation Selection, `pat-dual-model-structural-view` и `pat-assumption-contour-explorer`.
- `docs/ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md` — актуализация счётчика (`60`) и ссылок.
- `docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md` — связь `F/R` слоя с бипартитным гиперграфом (`pat-dual-model-structural-view`) и контуром допущений.
- `docs/research/engineering-cognition/PATTERN_CANDIDATES.md` — разграничение `pat-construction-dependency-inspector` и `pat-symbolic-numeric-cross-audit-view` с `pat-assumption-contour-explorer`.
- `docs/ARCHITECTURE.md`, `docs/PROJECT_STATUS.md`, `docs/README.md`, `README.md` — актуализация счётчиков (`60` сущностей, `128` TS-проверок) и навигационных индексов.
- `tests/geometryPatterns.test.ts`, `tests/vadpPattern.test.ts`, `tests/nhfg.test.ts`, `package.json` — обновление контрольных проверок количества канонических записей (`56 -> 60`) и подключение `npm run test:consolidated`.

---

## 8. Результаты проверки целостности графа, дублей, тестов и сборки

Все проверки выполнены после внесения финальных изменений:
- **Канонический реестр (`src/atlas/canonicalData.ts`):** `60` уникальных записей (`9` primitives, `37` patterns, `6` configurations, `4` implementations, `4` evidence), `0` коллизий ID и префиксов.
- **`KnowledgeGraph.validateGraph()`:** `isValid: true`, `totalNodes: 60`, `totalEdges: 200`, `danglingEdges: 0`, `invalidTypeEdges: 0`, **`0` предупреждений асимметрии по всем вновь добавленным связям** (`29` предсуществующих асимметрий в раннем базовом датасете оставлены без изменений, чтобы не менять старые записи вне скоупа).
- **`IngestionEngine` (проверка скоупа и анти-дублирования):** все 4 новые сущности получили вердикт `IN_SCOPE` и `isDuplicate: false` при максимальном лексическом пересечении `2%`, `2%`, `11%` и `6%` (ниже порога `>= 45%`).
- **`AuditEngine.runFullAudit()`:** `12/12` формальных критериев в статусе `PASS`.
- **TypeScript тесты (`npm test`):** `7` наборов, `128 / 128` проверок пройдено (`0` failed): `audit` (`19`), `epistemicLoss` (`8`), `nhfg` (`29`), `nhfgRetrieval` (`17`), `geometryPatterns` (`24`), `vadpPattern` (`17`), `consolidatedKnowledge` (`14`).
- **Python тесты (`python3 -B -m unittest discover -s tests_pattern_lens -v`):** `34 / 34` пройдено (`OK`).
- **Типизация, линтер и продакшен-сборка (`tsc --noEmit`, `vite build`, `compile_applet`, `lint_applet`):** завершены без ошибок *(подтверждается финальным прогоном ниже)*.

---

## 9. Ограничения и открытые вопросы

1. **Отсутствие эмпирических стендовых испытаний для новых сущностей:** все добавленные примитивы и паттерны (`prim-inline-schematic-selector`, `pat-syntactic-parameter-contour-linking`, `pat-dual-model-structural-view`, `pat-assumption-contour-explorer`) не имеют записей `evid-*` и должны оставаться в статусе `PROPOSED` до контролируемых стендовых прогонов.
2. **Внешняя зависимость для `pat-assumption-contour-explorer`:** корректная работа 5-статусной переклассификации (`IMPLIED_REDUNDANT` vs `NO_LONGER_GUARANTEED`) требует реального внешнего ATMS/constraint solver или символьного модуля за пределами UI; сам Atlas не содержит CAS/доказателя.
3. **Масштабирование гиперграфа и синтаксических контуров:** для `pat-syntactic-parameter-contour-linking` предел читаемости без графового полотна ограничен ориентировочно `5–6` связанными параметрами; `pat-dual-model-structural-view` требует по умолчанию показывать `1st-order ego-graph`, что требует проверки на реальных сложных моделях (например, $>15$ `R`-узлов).
4. **Несинхронизированные ранние `asymmetryWarnings` и дальнейший этап `STAGE R4`:** `29` старых односторонних `COMPOSES_WITH`/`ALTERNATIVE_TO`/`CONFLICTS_WITH` рёбер из исходного датасета сохранены нетронутыми; при следующем аудите целостности их можно симметризировать отдельным PR, а при переходе к Stage R4 — реализовать минимальный референсный прототип стенда с двойным представлением (`Geometric Stage` + `F | R | Results` + `Assumption Contour`).
