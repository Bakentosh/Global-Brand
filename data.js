const PORTAL_DATA = {
  ticker: [
    "NORDIC ICE", "BOTANICA DRY", "AQUA PURE", "STEPPE GOLD", 
    "GLACIER 0.5", "ROYAL RESERVE", "CRYSTAL DROP", "VELVET VODKA",
    "ALPINE WATER", "CRAFT TONIC", "WILD BERRY", "BLACK LABEL"
  ],
  stackSections: [
    {
      num: "01 / ДОСТУП ПО РОЛЯМ",
      title: "Каждый видит только то, что нужно для работы",
      desc: "Дистрибьютор скачивает фото и сертификаты с водяным знаком. Маркетинг берет KV и брендбуки. Производство — дилайны и чертежи тары.",
      tag: "RBAC ЗАЩИТА"
    },
    {
      num: "02 / ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ",
      title: "Никаких старых макетов в чатах и почте",
      desc: "Каждый SKU имеет статус актуальности, дату последнего обновления и паспорт логистики. Типография всегда печатает свежий файл.",
      tag: "АКТУАЛЬНО 2026"
    },
    {
      num: "03 / МАСШТАБ 100+ МАРОК",
      title: "Активные на полке и замороженный архив",
      desc: "Управляйте всем портфелем в один клик: переключайте тумблер архивных марок или ищите любой продукт по штрихкоду EAN-13.",
      tag: "114 БРЕНДОВ В БАЗЕ"
    }
  ],
  trains: [
    {
      brand: "NORDIC ICE — ВОДКА",
      sub: "Крепкий алкоголь • На полке",
      items: [
        { id: "NI-05", status: "shelf", badge: "АКТУАЛЬНО", vol: "0.5L Стекло", title: "Рендер бутылки (Студия)", ean: "4870001234561", shape: "bottle", roles: ["distributor", "marketing", "production"], url: "https://yandex.ru" },
        { id: "NI-07", status: "shelf", badge: "АКТУАЛЬНО", vol: "0.7L Стекло", title: "Key Visual: Лед и стекло", ean: "4870001234578", shape: "glass", roles: ["distributor", "marketing"], url: "https://yandex.ru" },
        { id: "NI-CAD", status: "shelf", badge: "ПРОИЗВОДСТВО", vol: "0.5L / 0.7L", title: "Дилайн этикетки + Конгрев (.AI)", ean: "4870001234585", shape: "grid", roles: ["production"], url: "https://yandex.ru" },
        { id: "NI-DOC", status: "shelf", badge: "СЕРТИФИКАТ", vol: "Вся линейка", title: "Декларация соответствия ЕАЭС", ean: "4870001234592", shape: "doc", roles: ["distributor", "marketing"], url: "https://yandex.ru" }
      ]
    },
    {
      brand: "AQUA PURE — МИНЕРАЛЬНАЯ ВОДА",
      sub: "Вода и напитки • На полке",
      items: [
        { id: "AQ-05", status: "shelf", badge: "АКТУАЛЬНО", vol: "0.5L ПЭТ", title: "Пакшот Aqua Pure Газ.", ean: "4870009876543", shape: "bottle", roles: ["distributor", "marketing", "production"], url: "https://yandex.ru" },
        { id: "AQ-10", status: "work", badge: "В РАБОТЕ", vol: "1.0L Спорт", title: "Развертка этикетки v0.4", ean: "4870009876550", shape: "grid", roles: ["marketing", "production"], url: "https://yandex.ru" },
        { id: "AQ-POS", status: "shelf", badge: "HORECA", vol: "Ритейл / ТТ", title: "Планограмма выкладки", ean: "4870009876567", shape: "doc", roles: ["distributor", "marketing"], url: "https://yandex.ru" },
        { id: "AQ-EMP", status: "empty", badge: "ПУСТОЙ СЛОТ", vol: "0.25L Стекло", title: "Ожидается: 3D-ролик волны", ean: "—", shape: "bottle", roles: ["distributor", "marketing", "production"], url: "#" }
      ]
    },
    {
      brand: "BOTANICA & АРХИВ ПОРТФЕЛЯ",
      sub: "Джин и замороженные марки",
      items: [
        { id: "BT-07", status: "shelf", badge: "АКТУАЛЬНО", vol: "0.7L Стекло", title: "Botanica Dry Gin (Подача)", ean: "4870005551112", shape: "glass", roles: ["distributor", "marketing"], url: "https://yandex.ru" },
        { id: "BT-MN", status: "shelf", badge: "МЕНЮ", vol: "Формат А4", title: "Коктейльная карта для баров", ean: "4870005551129", shape: "doc", roles: ["distributor", "marketing"], url: "https://yandex.ru" },
        { id: "AR-01", status: "archive", badge: "АРХИВ 2023", vol: "0.5L Стекло", title: "Steppe Gold (Заморожен)", ean: "4870003330009", shape: "bottle", roles: ["distributor", "marketing", "production"], url: "https://yandex.ru" }
      ]
    }
  ]
};
