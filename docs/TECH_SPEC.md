# micraft Technical Specification (v0)

## 1. High-level Architecture
- `client`: рендер, ввод, UI, локальная симуляция.
- `server` (single-player как embedded): authoritative world state.
- `shared`: типы данных и сериализация.

## 2. World Model
- Мир разбит на чанки: `16 x 16 x 256`.
- Блок хранится как:
  - `id: uint16`
  - `meta: uint8`
  - `light: uint8`

## 3. Chunk Lifecycle
1. Запрос чанков вокруг игрока (view distance).
2. Генерация из `seed`, если чанк отсутствует в storage.
3. Построение mesh.
4. Стриминг в клиент.
5. Выгрузка при удалении от игрока.

## 4. Generation Pipeline
- Heightmap через noise.
- Назначение биомов (температура/влажность).
- Carving пещер (3D noise).
- Раскладка руд по высоте.
- Placement деревьев/структур.

## 5. Rendering Requirements
- Face culling для скрытых граней.
- Greedy meshing для снижения количества полигонов.
- Раздельные меши для opaque/transparent блоков.
- Texture atlas.

## 6. Performance Targets (MVP)
- 60 FPS на средней конфигурации в 1080p.
- Время генерации 1 чанка: < 25ms (в фоне).
- Память на активные чанки: < 1.5 GB при view distance 10.

## 7. Save Format
- Регион-файлы по 32x32 чанка.
- Каждому чанку: заголовок + сжатые данные (LZ4/Zstd).
- Версионирование формата через `save_version`.

## 8. Networking (Phase 2)
- Authoritative server.
- Delta updates чанков и entities.
- Interpolation для движения мобов и игроков.
