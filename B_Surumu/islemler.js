// Kütüphane Atölyesi - tüm etkileşimler
// Kalıcı SQLite verilerine yerel Node.js API üzerinden erişilir.

"use strict";

// ---------- Çok dilli arayüz ----------
// Türkçe özgün metindir. Sütun sırası: Türkçe, İngilizce, Almanca,
// Fransızca, İspanyolca, Arapça. Yerel çeviriler; internet gerekmez.
const dilKodlari = ["tr", "en", "de", "fr", "es", "ar"];
const arayuzCevirileri = [
    ["İki katta toplam 114 koltuk. Tarihini ve saatini seç, sonra krokideki boş koltuğa dokunarak rezervasyon yap.", "114 seats across two floors. Select a date and time, then tap an available seat to reserve it.", "114 Plätze auf zwei Etagen. Wähle Datum und Zeit und tippe dann auf einen freien Platz.", "114 places sur deux étages. Choisissez une date et une heure, puis une place libre pour la réserver.", "114 asientos en dos plantas. Elige fecha y hora y toca un asiento libre para reservar.", "114 مقعدًا في طابقين. اختر التاريخ والوقت ثم اضغط على مقعد متاح لحجزه."],
    ["Kat seçimi", "Select floor", "Etage wählen", "Choisir un étage", "Elegir planta", "اختر الطابق"],
    ["1. Kat", "Floor 1", "1. Etage", "1er étage", "Planta 1", "الطابق الأول"],
    ["2. Kat", "Floor 2", "2. Etage", "2e étage", "Planta 2", "الطابق الثاني"],
    ["Kat", "Floor", "Etage", "Étage", "Planta", "الطابق"],
    ["{sayi}/{toplam} boş", "{sayi}/{toplam} available", "{sayi}/{toplam} frei", "{sayi}/{toplam} libres", "{sayi}/{toplam} libres", "{sayi}/{toplam} متاح"],
    ["50 koltuk", "50 seats", "50 Plätze", "50 places", "50 asientos", "50 مقعدًا"],
    ["64 koltuk", "64 seats", "64 Plätze", "64 places", "64 asientos", "64 مقعدًا"],
    ["40 koltuk", "40 seats", "40 Plätze", "40 places", "40 asientos", "40 مقعدًا"],
    ["24 koltuk", "24 seats", "24 Plätze", "24 places", "24 asientos", "24 مقعدًا"],
    ["Ortak masa 4", "Shared desk 4", "Gruppentisch 4", "Table partagée 4", "Mesa compartida 4", "طاولة مشتركة 4"],
    ["Ortak masa 5", "Shared desk 5", "Gruppentisch 5", "Table partagée 5", "Mesa compartida 5", "طاولة مشتركة 5"],
    ["Ortak masa 6", "Shared desk 6", "Gruppentisch 6", "Table partagée 6", "Mesa compartida 6", "طاولة مشتركة 6"],
    ["Ortak masa 7", "Shared desk 7", "Gruppentisch 7", "Table partagée 7", "Mesa compartida 7", "طاولة مشتركة 7"],
    ["Ortak masa {sayi}", "Shared desk {sayi}", "Gruppentisch {sayi}", "Table partagée {sayi}", "Mesa compartida {sayi}", "طاولة مشتركة {sayi}"],
    ["MERDİVEN", "STAIRS", "TREPPE", "ESCALIER", "ESCALERAS", "السلالم"],
    ["ASANSÖR", "ELEVATOR", "AUFZUG", "ASCENSEUR", "ASCENSOR", "المصعد"],
    ["Rezervasyon penceresini açmak için boş bir koltuğa dokun.", "Tap an available seat to open the reservation window.", "Tippe auf einen freien Platz, um das Buchungsfenster zu öffnen.", "Touchez une place libre pour ouvrir la réservation.", "Toca un asiento libre para abrir la reserva.", "اضغط على مقعد متاح لفتح نافذة الحجز."],
    ["Koltuk rezervasyonu", "Seat reservation", "Platzreservierung", "Réservation de place", "Reserva de asiento", "حجز مقعد"],
    ["Seçilen saatlerde müsait", "Available for selected hours", "Zu den gewählten Zeiten frei", "Disponible aux heures choisies", "Disponible en horas seleccionadas", "متاح في الساعات المحددة"],
    ["Bu saatlerde dolu", "Occupied at these times", "Zu diesen Zeiten belegt", "Occupé à ces heures", "Ocupado en estas horas", "مشغول خلال هذه الساعات"],
    ["Rezervasyonu onayla", "Confirm reservation", "Buchung bestätigen", "Confirmer la réservation", "Confirmar reserva", "تأكيد الحجز"],
    ["Giriş yap ve devam et", "Sign in and continue", "Anmelden und fortfahren", "Se connecter et continuer", "Iniciar sesión y continuar", "سجّل الدخول وتابع"],
    ["Geçerli bir tarih ve saat seç.", "Choose a valid date and time.", "Wähle ein gültiges Datum und eine gültige Zeit.", "Choisissez une date et une heure valides.", "Elige una fecha y hora válidas.", "اختر تاريخًا ووقتًا صالحين."],
    ["Kat {kat} · {kod}", "Floor {kat} · {kod}", "Etage {kat} · {kod}", "Étage {kat} · {kod}", "Planta {kat} · {kod}", "الطابق {kat} · {kod}"],
    ["Kütüphane Atölyesi | Okumaya ve üretmeye alan aç", "Library Workshop | Make room for ideas", "Bibliotheksatelier | Raum für Ideen", "Atelier bibliothèque | Place aux idées", "Taller Biblioteca | Espacio para ideas", "ورشة المكتبة | مساحة للأفكار"],
    ["İçeriğe geç", "Skip to content", "Zum Inhalt", "Aller au contenu", "Ir al contenido", "انتقل إلى المحتوى"],
    ["Kütüphane", "Library", "Bibliothek", "Bibliothèque", "Biblioteca", "المكتبة"],
    ["ATÖLYESİ", "WORKSHOP", "ATELIER", "ATELIER", "TALLER", "الورشة"],
    ["Ana sayfa", "Home", "Startseite", "Accueil", "Inicio", "الرئيسية"],
    ["Kitaplar", "Books", "Bücher", "Livres", "Libros", "الكتب"],
    ["Salon rezervasyonu", "Study spaces", "Lernplätze", "Espaces de travail", "Espacios de estudio", "أماكن الدراسة"],
    ["Hesabım", "My account", "Mein Konto", "Mon compte", "Mi cuenta", "حسابي"],
    ["İletişim", "Contact", "Kontakt", "Contact", "Contacto", "اتصل بنا"],
    ["Giriş yap", "Sign in", "Anmelden", "Se connecter", "Iniciar sesión", "تسجيل الدخول"],
    ["Kayıt ol", "Register", "Registrieren", "S'inscrire", "Registrarse", "إنشاء حساب"],
    ["Çıkış yap", "Sign out", "Abmelden", "Se déconnecter", "Cerrar sesión", "تسجيل الخروج"],
    ["Bilgiye açık bir alan", "A space open to knowledge", "Ein Raum für Wissen", "Un espace ouvert au savoir", "Un espacio abierto al conocimiento", "مساحة مفتوحة للمعرفة"],
    ["Sessiz bir köşe, yeni bir kitap veya birlikte çalışacağın bir masa. Kütüphane Atölyesi'nde sana uygun bir yer var.", "A quiet corner, a new book or a shared desk. Find your place at the Library Workshop.", "Eine ruhige Ecke, ein neues Buch oder ein gemeinsamer Tisch. Im Bibliotheksatelier findest du deinen Platz.", "Un coin calme, un nouveau livre ou une table partagée. Trouvez votre place à l’Atelier bibliothèque.", "Un rincón tranquilo, un libro nuevo o una mesa compartida. Encuentra tu lugar en el Taller Biblioteca.", "ركن هادئ أو كتاب جديد أو طاولة مشتركة. ستجد مكانك في ورشة المكتبة."],
    ["Çalışma yeri ayırt", "Book a study seat", "Lernplatz buchen", "Réserver une place", "Reservar un asiento", "احجز مقعد دراسة"],
    ["Kitapları keşfet", "Explore books", "Bücher entdecken", "Découvrir les livres", "Explorar libros", "استكشف الكتب"],
    ["Pazartesi–Cumartesi · 09.00–21.00", "Monday–Saturday · 09:00–21:00", "Montag–Samstag · 09:00–21:00", "Lundi–samedi · 09h–21h", "Lunes–sábado · 09:00–21:00", "الاثنين–السبت · 09:00–21:00"],
    ["Her fikre yer var.", "Room for every idea.", "Platz für jede Idee.", "Une place pour chaque idée.", "Hay espacio para cada idea.", "مساحة لكل فكرة."],
    ["Kitaplar · Bireysel alanlar · Ortak çalışma", "Books · Individual spaces · Collaboration", "Bücher · Einzelplätze · Zusammenarbeit", "Livres · Places individuelles · Collaboration", "Libros · Espacios individuales · Colaboración", "كتب · مساحات فردية · عمل مشترك"],
    ["Katalogdaki kitaplar", "Books in the catalog", "Bücher im Katalog", "Livres au catalogue", "Libros en el catálogo", "كتب في الفهرس"],
    ["Bireysel çalışma koltuğu", "Individual study seats", "Einzelarbeitsplätze", "Places individuelles", "Asientos individuales", "مقاعد دراسة فردية"],
    ["Ortak çalışma koltuğu", "Shared study seats", "Gemeinschaftsarbeitsplätze", "Places partagées", "Asientos compartidos", "مقاعد دراسة مشتركة"],
    ["12 saat", "12 hours", "12 Stunden", "12 heures", "12 horas", "12 ساعة"],
    ["Günlük çalışma süresi", "Daily opening hours", "Tägliche Öffnungszeit", "Durée d’ouverture quotidienne", "Horas de apertura diarias", "ساعات العمل اليومية"],
    ["Kütüphanemiz", "Our library", "Unsere Bibliothek", "Notre bibliothèque", "Nuestra biblioteca", "مكتبتنا"],
    ["Birlikte büyüyen bir mekân", "A place to grow together", "Ein Ort zum gemeinsamen Wachsen", "Un lieu pour grandir ensemble", "Un lugar para crecer juntos", "مكان لننمو معًا"],
    ["Hikâyemiz", "Our story", "Unsere Geschichte", "Notre histoire", "Nuestra historia", "قصتنا"],
    ["Kütüphane Atölyesi, öğrencilerin ders çalışabileceği, araştırmacıların kaynaklara ulaşabileceği ve kitap severlerin huzurla okuyabileceği bir mekân fikrinden doğdu.", "The Library Workshop grew from an idea: a place for students to study, researchers to find resources and readers to enjoy books in peace.", "Das Bibliotheksatelier entstand aus der Idee eines Ortes zum Lernen, Forschen und entspannten Lesen.", "L’Atelier bibliothèque est né de l’idée d’un lieu pour étudier, faire des recherches et lire en toute tranquillité.", "El Taller Biblioteca nació como un lugar para estudiar, investigar y disfrutar de la lectura en calma.", "نشأت ورشة المكتبة من فكرة مكان يتيح للطلاب الدراسة وللباحثين الوصول إلى المصادر وللقراء الاستمتاع بالكتب بهدوء."],
    ["Geleneksel kütüphane kültürünü modern çalışma alanlarıyla bir araya getirirken, her ziyaretçinin bilgiye erişmesini ve kendi hızında üretmesini amaçlıyoruz.", "Combining traditional library culture with modern study areas, we help every visitor access knowledge and work at their own pace.", "Wir verbinden Bibliothekskultur mit modernen Lernräumen, damit alle Wissen nutzen und in ihrem eigenen Tempo arbeiten können.", "Nous associons la culture des bibliothèques aux espaces de travail modernes afin que chacun accède au savoir à son rythme.", "Unimos la cultura bibliotecaria con espacios modernos para que cada visitante acceda al conocimiento a su ritmo.", "نجمع بين ثقافة المكتبات التقليدية ومساحات العمل الحديثة ليتمكن كل زائر من الوصول إلى المعرفة والعمل وفق وتيرته."],
    ["Başlangıç", "Beginning", "Anfang", "Début", "Comienzo", "البداية"],
    ["Kitap ve okuma paylaşımı", "Sharing books and reading", "Bücher und Leseerlebnisse teilen", "Partage de livres et de lectures", "Compartir libros y lecturas", "مشاركة الكتب والقراءة"],
    ["Gelişim", "Growth", "Entwicklung", "Développement", "Desarrollo", "التطور"],
    ["Bireysel ve ortak çalışma alanları", "Individual and shared study spaces", "Einzel- und Gemeinschaftsplätze", "Espaces de travail individuels et partagés", "Espacios individuales y compartidos", "مساحات دراسة فردية ومشتركة"],
    ["Bugün", "Today", "Heute", "Aujourd’hui", "Hoy", "اليوم"],
    ["Dijital katalog ve çevrim içi yer ayırtma", "Digital catalog and online seat booking", "Digitaler Katalog und Online-Buchung", "Catalogue numérique et réservation en ligne", "Catálogo digital y reservas en línea", "فهرس رقمي وحجز مقاعد عبر الإنترنت"],
    ["Sessiz okumaya ve araştırmaya uygun alanlar.", "Spaces for quiet reading and research.", "Räume zum ruhigen Lesen und Forschen.", "Espaces pour la lecture et la recherche au calme.", "Espacios para leer e investigar en silencio.", "مساحات للقراءة والبحث بهدوء."],
    ["Kitap kataloğu", "Book catalog", "Bücherkatalog", "Catalogue de livres", "Catálogo de libros", "فهرس الكتب"],
    ["Farklı türlerde 100 kitap, yazar ve kitap adına göre kolay arama.", "100 books across genres, searchable by title and author.", "100 Bücher verschiedener Genres, nach Titel und Autor durchsuchbar.", "100 livres de différents genres, recherchables par titre et auteur.", "100 libros de distintos géneros, con búsqueda por título y autor.", "100 كتاب من أنواع مختلفة مع البحث بالعنوان والمؤلف."],
    ["Sessiz çalışma", "Quiet study", "Ruhiges Lernen", "Travail au calme", "Estudio silencioso", "دراسة هادئة"],
    ["Bireysel masalarda odaklan ve kendi çalışma zamanını planla.", "Focus at individual desks and plan your own study time.", "Konzentriere dich am Einzelplatz und plane deine Lernzeit.", "Concentrez-vous à une table individuelle et planifiez votre temps.", "Concéntrate en mesas individuales y planifica tu tiempo.", "ركّز في مكتب فردي وخطّط لوقت دراستك."],
    ["Ortak çalışma", "Collaborative study", "Gemeinsames Lernen", "Travail collaboratif", "Estudio colaborativo", "دراسة مشتركة"],
    ["Grup projeleri ve araştırmalar için paylaşımlı oturma alanları.", "Shared seating for group projects and research.", "Gemeinschaftsplätze für Gruppenprojekte und Forschung.", "Places partagées pour les projets et la recherche en groupe.", "Asientos compartidos para proyectos grupales e investigación.", "مقاعد مشتركة للمشاريع الجماعية والبحث."],
    ["Yer ayırtma", "Seat booking", "Platzbuchung", "Réservation de place", "Reserva de asiento", "حجز مقعد"],
    ["Tarih ve saat seçerek müsait bir çalışma koltuğuna rezervasyon yap.", "Choose a date and time to reserve an available study seat.", "Wähle Datum und Zeit und buche einen freien Lernplatz.", "Choisissez une date et une heure pour réserver une place libre.", "Elige fecha y hora para reservar un asiento disponible.", "اختر التاريخ والوقت لحجز مقعد دراسة متاح."],
    ["Kitaplık ve araştırma alanı", "Bookshelves and research area", "Bücherregale und Forschungsbereich", "Rayonnages et espace de recherche", "Estanterías y zona de investigación", "رفوف الكتب ومساحة البحث"],
    ["Okuma ve atölye çalışmaları", "Reading and workshops", "Lesen und Workshops", "Lecture et ateliers", "Lectura y talleres", "القراءة وورش العمل"],
    ["Çalışma saatleri", "Opening hours", "Öffnungszeiten", "Horaires d’ouverture", "Horario de apertura", "ساعات العمل"],
    ["Pazartesi – Cuma", "Monday – Friday", "Montag – Freitag", "Lundi – vendredi", "Lunes – viernes", "الاثنين – الجمعة"],
    ["Cumartesi", "Saturday", "Samstag", "Samedi", "Sábado", "السبت"],
    ["Pazar", "Sunday", "Sonntag", "Dimanche", "Domingo", "الأحد"],
    ["Kapalı", "Closed", "Geschlossen", "Fermé", "Cerrado", "مغلق"],
    ["Resmî tatillerde saatler değişebilir.", "Hours may vary on public holidays.", "An Feiertagen können die Zeiten abweichen.", "Les horaires peuvent varier les jours fériés.", "El horario puede variar en días festivos.", "قد تتغير الساعات في العطلات الرسمية."],
    ["Kütüphane koleksiyonu", "Library collection", "Bibliotheksbestand", "Collection de la bibliothèque", "Colección de la biblioteca", "مجموعة المكتبة"],
    ["Bir sonraki kitabını bul.", "Find your next book.", "Finde dein nächstes Buch.", "Trouvez votre prochain livre.", "Encuentra tu próximo libro.", "اعثر على كتابك القادم."],
    ["Romanlardan bilim kitaplarına, keşfedilecek 100 farklı eser.", "Discover 100 books, from fiction to science.", "Entdecke 100 Bücher, von Romanen bis zur Wissenschaft.", "Découvrez 100 livres, des romans aux sciences.", "Descubre 100 libros, desde novelas hasta ciencia.", "اكتشف 100 كتاب، من الروايات إلى العلوم."],
    ["Kitap veya yazar ara", "Search books or authors", "Buch oder Autor suchen", "Rechercher livre ou auteur", "Buscar libros o autores", "ابحث عن كتاب أو مؤلف"],
    ["Kitap veya yazar adı ara...", "Search title or author...", "Titel oder Autor suchen...", "Rechercher un titre ou un auteur...", "Buscar título o autor...", "ابحث بالعنوان أو المؤلف..."],
    ["Kitap türü", "Book genre", "Buchgenre", "Genre du livre", "Género del libro", "نوع الكتاب"],
    ["Tüm türler", "All genres", "Alle Genres", "Tous les genres", "Todos los géneros", "كل الأنواع"],
    ["Roman", "Novel", "Roman", "Roman", "Novela", "رواية"],
    ["Öykü", "Short stories", "Kurzgeschichten", "Nouvelles", "Relatos", "قصص قصيرة"],
    ["Bilim kurgu", "Science fiction", "Science-Fiction", "Science-fiction", "Ciencia ficción", "خيال علمي"],
    ["Bilim Kurgu", "Science fiction", "Science-Fiction", "Science-fiction", "Ciencia ficción", "خيال علمي"],
    ["Felsefe", "Philosophy", "Philosophie", "Philosophie", "Filosofía", "فلسفة"],
    ["Bilim", "Science", "Wissenschaft", "Sciences", "Ciencia", "علوم"],
    ["Stok durumu", "Availability", "Verfügbarkeit", "Disponibilité", "Disponibilidad", "التوفر"],
    ["Tüm kitaplar", "All books", "Alle Bücher", "Tous les livres", "Todos los libros", "كل الكتب"],
    ["Ödünç alınabilir", "Available to borrow", "Ausleihbar", "Disponible au prêt", "Disponible para préstamo", "متاح للاستعارة"],
    ["Tükenmiş", "Unavailable", "Nicht verfügbar", "Indisponible", "No disponible", "غير متاح"],
    ["♡ Favorilerim", "♡ Favorites", "♡ Favoriten", "♡ Favoris", "♡ Favoritos", "♡ المفضلة"],
    ["♥ Favorilerim", "♥ Favorites", "♥ Favoriten", "♥ Favoris", "♥ Favoritos", "♥ المفضلة"],
    ["Filtreleri temizle", "Clear filters", "Filter zurücksetzen", "Effacer les filtres", "Limpiar filtros", "مسح عوامل التصفية"],
    ["Kitap bulunamadı", "No books found", "Keine Bücher gefunden", "Aucun livre trouvé", "No se encontraron libros", "لم يتم العثور على كتب"],
    ["Farklı bir arama yazabilir veya filtreleri temizleyebilirsin.", "Try another search or clear the filters.", "Versuche eine andere Suche oder setze die Filter zurück.", "Essayez une autre recherche ou effacez les filtres.", "Prueba otra búsqueda o limpia los filtros.", "جرّب بحثًا آخر أو امسح عوامل التصفية."],
    ["← Önceki", "← Previous", "← Zurück", "← Précédent", "← Anterior", "السابق ←"],
    ["Sonraki →", "Next →", "Weiter →", "Suivant →", "Siguiente →", "→ التالي"],
    ["İncele", "Details", "Details", "Détails", "Detalles", "التفاصيل"],
    ["Çalışma alanları", "Study spaces", "Lernbereiche", "Espaces de travail", "Espacios de estudio", "مساحات الدراسة"],
    ["Çalışacağın yeri seç.", "Choose where to study.", "Wähle deinen Lernplatz.", "Choisissez votre place de travail.", "Elige dónde estudiar.", "اختر مكان دراستك."],
    ["09.00–21.00 arasında başlangıç ve bitişini sen seç. Rezervasyon oluşturmak için üye girişi gerekir.", "Choose your start and end time between 09:00 and 21:00. Sign in to make a reservation.", "Wähle Start und Ende zwischen 09:00 und 21:00. Zum Buchen ist eine Anmeldung nötig.", "Choisissez votre créneau entre 9h et 21h. Connectez-vous pour réserver.", "Elige inicio y fin entre las 09:00 y las 21:00. Inicia sesión para reservar.", "اختر وقت البداية والنهاية بين 09:00 و21:00. يلزم تسجيل الدخول للحجز."],
    ["Rezervasyon tarihi", "Reservation date", "Buchungsdatum", "Date de réservation", "Fecha de reserva", "تاريخ الحجز"],
    ["Başlangıç saati", "Start time", "Startzeit", "Heure de début", "Hora de inicio", "وقت البداية"],
    ["Bitiş saati", "End time", "Endzeit", "Heure de fin", "Hora de fin", "وقت النهاية"],
    ["boş", "available", "frei", "libre", "libre", "متاح"],
    ["dolu", "occupied", "belegt", "occupé", "ocupado", "مشغول"],
    ["seçili", "selected", "ausgewählt", "sélectionné", "seleccionado", "محدد"],
    ["GİRİŞ", "ENTRANCE", "EINGANG", "ENTRÉE", "ENTRADA", "المدخل"],
    ["DANIŞMA", "RECEPTION", "EMPFANG", "ACCUEIL", "RECEPCIÓN", "الاستقبال"],
    ["Bireysel çalışma salonu", "Individual study room", "Einzellernraum", "Salle de travail individuel", "Sala de estudio individual", "قاعة الدراسة الفردية"],
    ["32 koltuk", "32 seats", "32 Plätze", "32 places", "32 asientos", "32 مقعدًا"],
    ["KORİDOR", "CORRIDOR", "FLUR", "COULOIR", "PASILLO", "الممر"],
    ["Ortak çalışma salonu", "Shared study room", "Gruppenlernraum", "Salle de travail partagé", "Sala de estudio compartido", "قاعة الدراسة المشتركة"],
    ["18 koltuk", "18 seats", "18 Plätze", "18 places", "18 asientos", "18 مقعدًا"],
    ["Ortak masa 1", "Shared desk 1", "Gruppentisch 1", "Table partagée 1", "Mesa compartida 1", "طاولة مشتركة 1"],
    ["Ortak masa 2", "Shared desk 2", "Gruppentisch 2", "Table partagée 2", "Mesa compartida 2", "طاولة مشتركة 2"],
    ["Ortak masa 3", "Shared desk 3", "Gruppentisch 3", "Table partagée 3", "Mesa compartida 3", "طاولة مشتركة 3"],
    ["Boş koltuk", "Available seat", "Freier Platz", "Place libre", "Asiento libre", "مقعد متاح"],
    ["Dolu koltuk", "Occupied seat", "Belegter Platz", "Place occupée", "Asiento ocupado", "مقعد مشغول"],
    ["Seçtiğin koltuk", "Selected seat", "Ausgewählter Platz", "Place sélectionnée", "Asiento seleccionado", "المقعد المحدد"],
    ["Rezervasyon özeti", "Booking summary", "Buchungsübersicht", "Récapitulatif de réservation", "Resumen de reserva", "ملخص الحجز"],
    ["Yerini ayırt", "Reserve your seat", "Buche deinen Platz", "Réservez votre place", "Reserva tu asiento", "احجز مقعدك"],
    ["Krokiden bir koltuk seç", "Select a seat on the plan", "Wähle einen Platz im Plan", "Sélectionnez une place sur le plan", "Selecciona un asiento en el plano", "اختر مقعدًا على المخطط"],
    ["Tarih", "Date", "Datum", "Date", "Fecha", "التاريخ"],
    ["Saat", "Time", "Uhrzeit", "Heure", "Hora", "الوقت"],
    ["Süre", "Duration", "Dauer", "Durée", "Duración", "المدة"],
    ["Ücret", "Fee", "Gebühr", "Tarif", "Precio", "التكلفة"],
    ["Ücretsiz", "Free", "Kostenlos", "Gratuit", "Gratis", "مجاني"],
    ["Rezervasyon için giriş yapmalısın.", "Sign in to reserve a seat.", "Melde dich an, um einen Platz zu buchen.", "Connectez-vous pour réserver une place.", "Inicia sesión para reservar un asiento.", "سجّل الدخول لحجز مقعد."],
    ["Rezervasyonu oluştur", "Create reservation", "Reservierung erstellen", "Créer la réservation", "Crear reserva", "إنشاء الحجز"],
    ["Seçimi temizle", "Clear selection", "Auswahl löschen", "Effacer la sélection", "Borrar selección", "مسح التحديد"],
    ["Kişisel planın", "Your personal plan", "Dein persönlicher Plan", "Votre planning", "Tu plan personal", "خطتك الشخصية"],
    ["Rezervasyonlarım", "My reservations", "Meine Reservierungen", "Mes réservations", "Mis reservas", "حجوزاتي"],
    ["Rezervasyon ve ödünç işlemlerin için giriş yap.", "Sign in to manage reservations and loans.", "Melde dich an, um Buchungen und Ausleihen zu verwalten.", "Connectez-vous pour gérer vos réservations et vos prêts.", "Inicia sesión para gestionar reservas y préstamos.", "سجّل الدخول لإدارة الحجوزات والاستعارات."],
    ["Henüz rezervasyonun yok.", "You have no reservations yet.", "Du hast noch keine Reservierungen.", "Vous n’avez pas encore de réservation.", "Aún no tienes reservas.", "ليس لديك حجوزات بعد."],
    ["Sana uygun bir koltuk seçerek çalışma planını oluşturabilirsin.", "Choose a seat to plan your study time.", "Wähle einen Platz, um deine Lernzeit zu planen.", "Choisissez une place pour organiser votre temps de travail.", "Elige un asiento para organizar tu tiempo de estudio.", "اختر مقعدًا لتنظيم وقت دراستك."],
    ["Yer ayırt", "Book a seat", "Platz buchen", "Réserver une place", "Reservar asiento", "احجز مقعدًا"],
    ["Ödünç aldığım kitaplar", "My borrowed books", "Meine ausgeliehenen Bücher", "Mes livres empruntés", "Mis libros prestados", "كتبي المستعارة"],
    ["Kitaplarını, iade tarihlerini ve stok durumunu buradan takip et.", "Track your books, due dates and availability here.", "Verfolge hier deine Bücher, Rückgabedaten und Verfügbarkeit.", "Suivez ici vos livres, dates de retour et disponibilités.", "Consulta aquí tus libros, vencimientos y disponibilidad.", "تابع كتبك وتواريخ الإرجاع والتوفر هنا."],
    ["Henüz ödünç kitap yok.", "No borrowed books yet.", "Noch keine ausgeliehenen Bücher.", "Aucun livre emprunté pour le moment.", "Aún no hay libros prestados.", "لا توجد كتب مستعارة بعد."],
    ["Katalogdaki kitapları incele ve müsait olanları ödünç al.", "Explore the catalog and borrow available books.", "Entdecke den Katalog und leihe verfügbare Bücher aus.", "Explorez le catalogue et empruntez les livres disponibles.", "Explora el catálogo y pide prestados los libros disponibles.", "استكشف الفهرس واستعر الكتب المتاحة."],
    ["Kitaplara göz at", "Browse books", "Bücher ansehen", "Parcourir les livres", "Ver libros", "تصفّح الكتب"],
    ["Bize ulaş", "Get in touch", "Kontaktiere uns", "Contactez-nous", "Contáctanos", "تواصل معنا"],
    ["Her zaman bir soruya yer var.", "There is always room for a question.", "Es gibt immer Platz für eine Frage.", "Il y a toujours de la place pour une question.", "Siempre hay espacio para una pregunta.", "هناك دائمًا مساحة للسؤال."],
    ["Katalog, çalışma alanları veya rezervasyonlarla ilgili bir sorun varsa bize yazabilirsin.", "Contact us with questions about the catalog, study spaces or bookings.", "Schreib uns bei Fragen zum Katalog, zu Lernplätzen oder Buchungen.", "Écrivez-nous pour toute question sur le catalogue, les espaces ou les réservations.", "Escríbenos si tienes preguntas sobre el catálogo, los espacios o las reservas.", "راسلنا إذا كانت لديك أسئلة عن الفهرس أو مساحات الدراسة أو الحجوزات."],
    ["E-posta", "Email", "E-Mail", "E-mail", "Correo electrónico", "البريد الإلكتروني"],
    ["Ziyaret saatleri", "Visiting hours", "Besuchszeiten", "Horaires de visite", "Horarios de visita", "ساعات الزيارة"],
    ["Pazartesi – Cumartesi, 09.00 – 21.00", "Monday – Saturday, 09:00 – 21:00", "Montag – Samstag, 09:00 – 21:00", "Lundi – samedi, 9h – 21h", "Lunes – sábado, 09:00 – 21:00", "الاثنين – السبت، 09:00 – 21:00"],
    ["Konum", "Location", "Standort", "Adresse", "Ubicación", "الموقع"],
    ["Örnek kampüs, Kütüphane Atölyesi", "Example campus, Library Workshop", "Beispielcampus, Bibliotheksatelier", "Campus fictif, Atelier bibliothèque", "Campus de ejemplo, Taller Biblioteca", "حرم افتراضي، ورشة المكتبة"],
    ["Mesaj gönder", "Send a message", "Nachricht senden", "Envoyer un message", "Enviar mensaje", "أرسل رسالة"],
    ["Adın ve soyadın", "Your full name", "Dein vollständiger Name", "Votre nom complet", "Tu nombre completo", "اسمك الكامل"],
    ["E-posta adresin", "Your email address", "Deine E-Mail-Adresse", "Votre adresse e-mail", "Tu correo electrónico", "بريدك الإلكتروني"],
    ["Konu", "Subject", "Betreff", "Sujet", "Asunto", "الموضوع"],
    ["Konu seç", "Choose a subject", "Betreff wählen", "Choisir un sujet", "Elige un asunto", "اختر موضوعًا"],
    ["Rezervasyon", "Reservation", "Reservierung", "Réservation", "Reserva", "حجز"],
    ["Üyelik", "Membership", "Mitgliedschaft", "Adhésion", "Membresía", "عضوية"],
    ["Diğer", "Other", "Andere", "Autre", "Otro", "أخرى"],
    ["Mesajın", "Your message", "Deine Nachricht", "Votre message", "Tu mensaje", "رسالتك"],
    ["Hakkımızda", "About us", "Über uns", "À propos", "Sobre nosotros", "نبذة عنا"],
    ["Katalog", "Catalog", "Katalog", "Catalogue", "Catálogo", "الفهرس"],
    ["Kütüphane Atölyesi", "Library Workshop", "Bibliotheksatelier", "Atelier bibliothèque", "Taller Biblioteca", "ورشة المكتبة"],
    ["Eğitim amacıyla hazırlanmış örnek kütüphane sitesi.", "Sample library website created for education.", "Beispiel-Bibliothekswebsite zu Lernzwecken.", "Site de bibliothèque fictif conçu à des fins éducatives.", "Sitio bibliotecario de ejemplo con fines educativos.", "موقع مكتبة تجريبي أُعد لأغراض تعليمية."],
    ["Hoş geldin.", "Welcome.", "Willkommen.", "Bienvenue.", "Bienvenido.", "أهلًا بك."],
    ["Aramıza katıl.", "Join us.", "Mach mit.", "Rejoignez-nous.", "Únete a nosotros.", "انضم إلينا."],
    ["Şifre", "Password", "Passwort", "Mot de passe", "Contraseña", "كلمة المرور"],
    ["Ad Soyad", "Full name", "Vollständiger Name", "Nom complet", "Nombre completo", "الاسم الكامل"],
    ["Şifre (en az 6 karakter)", "Password (at least 6 characters)", "Passwort (mindestens 6 Zeichen)", "Mot de passe (6 caractères minimum)", "Contraseña (al menos 6 caracteres)", "كلمة المرور (6 أحرف على الأقل)"],
    ["Şifre tekrar", "Repeat password", "Passwort wiederholen", "Confirmer le mot de passe", "Repetir contraseña", "تأكيد كلمة المرور"],
    ["Hesap oluştur", "Create account", "Konto erstellen", "Créer un compte", "Crear cuenta", "إنشاء حساب"],
    ["Bu örnek üyelik yalnızca sayfa açıkken çalışır; gerçek şifreni kullanma.", "This demo account works only while the page is open; do not use a real password.", "Dieses Demokonto funktioniert nur bei geöffneter Seite; nutze kein echtes Passwort.", "Ce compte de démonstration fonctionne uniquement tant que la page est ouverte ; n’utilisez pas de vrai mot de passe.", "Esta cuenta de demostración funciona solo mientras la página está abierta; no uses una contraseña real.", "يعمل هذا الحساب التجريبي أثناء فتح الصفحة فقط؛ لا تستخدم كلمة مرور حقيقية."],
    ["Raf kodu", "Shelf code", "Regalcode", "Code de rayon", "Código de estante", "رمز الرف"],
    ["Dil", "Language", "Sprache", "Langue", "Idioma", "اللغة"],
    ["Türkçe baskı", "Turkish edition", "Türkische Ausgabe", "Édition turque", "Edición turca", "طبعة تركية"],
    ["Toplam nüsha", "Total copies", "Gesamtexemplare", "Nombre d’exemplaires", "Ejemplares totales", "إجمالي النسخ"],
    ["Müsait nüsha", "Available copies", "Verfügbare Exemplare", "Exemplaires disponibles", "Ejemplares disponibles", "النسخ المتاحة"],
    ["Ödünç süresi", "Loan period", "Leihfrist", "Durée du prêt", "Período de préstamo", "مدة الاستعارة"],
    ["14 gün", "14 days", "14 Tage", "14 jours", "14 días", "14 يومًا"],
    ["Tahmini iade", "Estimated due date", "Voraussichtliche Rückgabe", "Date de retour prévue", "Fecha de devolución prevista", "تاريخ الإرجاع المتوقع"],
    ["Ödünç almak için giriş yapmalısın.", "Sign in to borrow this book.", "Melde dich an, um dieses Buch auszuleihen.", "Connectez-vous pour emprunter ce livre.", "Inicia sesión para pedir prestado este libro.", "سجّل الدخول لاستعارة هذا الكتاب."],
    ["Ödünç al", "Borrow", "Ausleihen", "Emprunter", "Pedir prestado", "استعر"],
    ["Kapat", "Close", "Schließen", "Fermer", "Cerrar", "إغلاق"],
    ["Kütüphane Atölyesi ana sayfası", "Library Workshop home", "Bibliotheksatelier Startseite", "Accueil de l’Atelier bibliothèque", "Inicio del Taller Biblioteca", "الصفحة الرئيسية لورشة المكتبة"],
    ["Menüyü aç", "Open menu", "Menü öffnen", "Ouvrir le menu", "Abrir menú", "فتح القائمة"],
    ["Menüyü kapat", "Close menu", "Menü schließen", "Fermer le menu", "Cerrar menú", "إغلاق القائمة"],
    ["Ana menü", "Main navigation", "Hauptnavigation", "Navigation principale", "Navegación principal", "القائمة الرئيسية"],
    ["Karanlık temaya geç", "Switch to dark theme", "Zum Dunkelmodus wechseln", "Activer le thème sombre", "Cambiar al tema oscuro", "التبديل إلى الوضع الداكن"],
    ["Aydınlık temaya geç", "Switch to light theme", "Zum Hellmodus wechseln", "Activer le thème clair", "Cambiar al tema claro", "التبديل إلى الوضع الفاتح"],
    ["Yüksek kitap raflarıyla sıcak ve aydınlık bir kütüphane", "A warm, bright library with tall bookshelves", "Eine helle Bibliothek mit hohen Bücherregalen", "Une bibliothèque lumineuse avec de grands rayonnages", "Una biblioteca luminosa con altas estanterías", "مكتبة مشرقة ذات رفوف كتب عالية"],
    ["Kütüphane kapasitesi", "Library capacity", "Bibliothekskapazität", "Capacité de la bibliothèque", "Capacidad de la biblioteca", "سعة المكتبة"],
    ["Rafları ve okuma masaları bulunan kütüphane salonu", "Library room with bookshelves and reading desks", "Bibliotheksraum mit Regalen und Lesetischen", "Salle de bibliothèque avec rayonnages et tables", "Sala bibliotecaria con estanterías y mesas", "قاعة مكتبة بها رفوف وطاولات قراءة"],
    ["Kütüphane hizmetleri", "Library services", "Bibliotheksdienste", "Services de la bibliothèque", "Servicios bibliotecarios", "خدمات المكتبة"],
    ["Kitaplıkların arasında bir çalışma alanı", "A study area among bookshelves", "Ein Lernbereich zwischen Bücherregalen", "Espace de travail entre les rayonnages", "Zona de estudio entre estanterías", "مساحة دراسة بين رفوف الكتب"],
    ["Okuma masasında kitaplar", "Books on a reading desk", "Bücher auf einem Lesetisch", "Livres sur une table de lecture", "Libros sobre una mesa de lectura", "كتب على طاولة قراءة"],
    ["Kitap listesi", "Book list", "Bücherliste", "Liste des livres", "Lista de libros", "قائمة الكتب"],
    ["Katalog sayfaları", "Catalog pages", "Katalogseiten", "Pages du catalogue", "Páginas del catálogo", "صفحات الفهرس"],
    ["Bireysel çalışma koltukları", "Individual study seats", "Einzelarbeitsplätze", "Places individuelles", "Asientos individuales", "مقاعد الدراسة الفردية"],
    ["Ortak çalışma koltukları", "Shared study seats", "Gruppenarbeitsplätze", "Places partagées", "Asientos compartidos", "مقاعد الدراسة المشتركة"],
    ["Nasıl yardımcı olabiliriz?", "How can we help?", "Wie können wir helfen?", "Comment pouvons-nous vous aider ?", "¿Cómo podemos ayudarte?", "كيف يمكننا مساعدتك؟"],
    ["Sayfanın başına dön", "Back to top", "Nach oben", "Retour en haut", "Volver arriba", "العودة إلى الأعلى"],
    ["Pencereyi kapat", "Close dialog", "Dialog schließen", "Fermer la fenêtre", "Cerrar ventana", "إغلاق النافذة"],
    ["Üyelik işlemi", "Membership action", "Mitgliedschaftsaktion", "Action d’adhésion", "Acción de membresía", "إجراء العضوية"],
    ["ornek@posta.com", "example@email.com", "beispiel@email.com", "exemple@email.com", "ejemplo@email.com", "example@email.com"],
    ["Şifren", "Your password", "Dein Passwort", "Votre mot de passe", "Tu contraseña", "كلمة مرورك"],
    ["Şifreni tekrar yaz", "Repeat your password", "Passwort erneut eingeben", "Répétez votre mot de passe", "Repite tu contraseña", "أعد إدخال كلمة المرور"],
    ["Bildirimi kapat", "Dismiss notification", "Benachrichtigung schließen", "Fermer la notification", "Cerrar notificación", "إغلاق الإشعار"],
    ["Raf:", "Shelf:", "Regal:", "Rayon :", "Estante:", "الرف:"],
    ["{mevcut}/{stok} adet müsait", "{mevcut}/{stok} available", "{mevcut}/{stok} verfügbar", "{mevcut}/{stok} disponibles", "{mevcut}/{stok} disponibles", "{mevcut}/{stok} متاح"],
    ["Şu an tükenmiş", "Currently unavailable", "Derzeit nicht verfügbar", "Actuellement indisponible", "No disponible actualmente", "غير متاح حاليًا"],
    ["{sayi} kitap bulundu", "{sayi} books found", "{sayi} Bücher gefunden", "{sayi} livres trouvés", "{sayi} libros encontrados", "تم العثور على {sayi} كتاب"],
    ["{sayi} adet", "{sayi} copies", "{sayi} Exemplare", "{sayi} exemplaires", "{sayi} ejemplares", "{sayi} نسخة"],
    ["Bu kitabı zaten ödünç aldın. Hesabım bölümünden iade edebilirsin.", "You have already borrowed this book. Return it from My account.", "Du hast dieses Buch bereits ausgeliehen. Gib es unter Mein Konto zurück.", "Vous avez déjà emprunté ce livre. Rendez-le depuis Mon compte.", "Ya pediste prestado este libro. Devuélvelo en Mi cuenta.", "لقد استعرت هذا الكتاب بالفعل. يمكنك إرجاعه من حسابي."],
    ["Bu kitabın tüm nüshaları şu an ödünçte.", "All copies of this book are currently on loan.", "Alle Exemplare sind derzeit ausgeliehen.", "Tous les exemplaires sont actuellement empruntés.", "Todos los ejemplares están prestados.", "جميع نسخ هذا الكتاب مستعارة حاليًا."],
    ["Kitabı 14 gün boyunca ücretsiz ödünç alabilirsin.", "Borrow this book free for 14 days.", "Leihe dieses Buch 14 Tage lang kostenlos aus.", "Empruntez ce livre gratuitement pendant 14 jours.", "Pide prestado este libro gratis durante 14 días.", "استعر هذا الكتاب مجانًا لمدة 14 يومًا."],
    ["Ödünç alındı", "Borrowed", "Ausgeliehen", "Emprunté", "Prestado", "تمت الاستعارة"],
    ["Müsait nüsha yok", "No copies available", "Keine Exemplare verfügbar", "Aucun exemplaire disponible", "No hay ejemplares disponibles", "لا توجد نسخ متاحة"],
    ["{ad} favorilere ekle", "Add {ad} to favorites", "{ad} zu Favoriten hinzufügen", "Ajouter {ad} aux favoris", "Añadir {ad} a favoritos", "أضف {ad} إلى المفضلة"],
    ["{ad} favorilerden çıkar", "Remove {ad} from favorites", "{ad} aus Favoriten entfernen", "Retirer {ad} des favoris", "Quitar {ad} de favoritos", "أزل {ad} من المفضلة"],
    ["Kitap favorilerden çıkarıldı.", "Book removed from favorites.", "Buch aus Favoriten entfernt.", "Livre retiré des favoris.", "Libro eliminado de favoritos.", "تمت إزالة الكتاب من المفضلة."],
    ["Kitap favorilerine eklendi.", "Book added to favorites.", "Buch zu Favoriten hinzugefügt.", "Livre ajouté aux favoris.", "Libro añadido a favoritos.", "تمت إضافة الكتاب إلى المفضلة."],
    ["İade: {tarih}", "Due: {tarih}", "Rückgabe: {tarih}", "Retour : {tarih}", "Devolución: {tarih}", "الإرجاع: {tarih}"],
    ["Alış: {tarih}", "Borrowed: {tarih}", "Ausleihe: {tarih}", "Emprunt : {tarih}", "Préstamo: {tarih}", "الاستعارة: {tarih}"],
    ["İade et", "Return book", "Buch zurückgeben", "Rendre le livre", "Devolver libro", "إرجاع الكتاب"],
    ["{ad} kitabını iade et", "Return {ad}", "{ad} zurückgeben", "Rendre {ad}", "Devolver {ad}", "أرجع {ad}"],
    ["{sayi} ödünç kitap", "{sayi} borrowed books", "{sayi} ausgeliehene Bücher", "{sayi} livres empruntés", "{sayi} libros prestados", "{sayi} كتب مستعارة"],
    ["Ödünç aldığın kitapları görmek için giriş yap.", "Sign in to see your borrowed books.", "Melde dich an, um deine ausgeliehenen Bücher zu sehen.", "Connectez-vous pour voir vos livres empruntés.", "Inicia sesión para ver tus libros prestados.", "سجّل الدخول لعرض كتبك المستعارة."],
    ["Katalogu herkes inceleyebilir; ödünç ve iade işlemleri üyeler içindir.", "Anyone can browse; borrowing and returns are for members.", "Alle können stöbern; Ausleihe und Rückgabe sind für Mitglieder.", "Tous peuvent consulter le catalogue ; prêts et retours sont réservés aux membres.", "Todos pueden explorar; los préstamos y devoluciones son para miembros.", "يمكن للجميع التصفح؛ الاستعارة والإرجاع للأعضاء."],
    ["{ad} iade edildi. Stok bilgisi güncellendi.", "{ad} returned. Availability updated.", "{ad} zurückgegeben. Bestand aktualisiert.", "{ad} rendu. Disponibilité mise à jour.", "{ad} devuelto. Disponibilidad actualizada.", "تم إرجاع {ad} وتحديث التوفر."],
    ["Kitabı ödünç almak için önce giriş yap.", "Sign in before borrowing a book.", "Melde dich vor der Ausleihe an.", "Connectez-vous avant d’emprunter un livre.", "Inicia sesión antes de pedir un libro prestado.", "سجّل الدخول قبل استعارة الكتاب."],
    ["Bu kitabı şu an ödünç alamazsın.", "You cannot borrow this book right now.", "Du kannst dieses Buch gerade nicht ausleihen.", "Vous ne pouvez pas emprunter ce livre actuellement.", "No puedes pedir prestado este libro ahora.", "لا يمكنك استعارة هذا الكتاب حاليًا."],
    ["Kitap başarıyla ödünç alındı.", "Book borrowed successfully.", "Buch erfolgreich ausgeliehen.", "Livre emprunté avec succès.", "Libro prestado correctamente.", "تمت استعارة الكتاب بنجاح."],
    ["{ad} ödünç alındı. Hesabım bölümünü inceleyebilirsin.", "{ad} borrowed. Check My account.", "{ad} ausgeliehen. Siehe Mein Konto.", "{ad} emprunté. Consultez Mon compte.", "{ad} prestado. Consulta Mi cuenta.", "تمت استعارة {ad}. راجع حسابي."],
    ["Geçmiş veya geçersiz bir tarihe rezervasyon yapılamaz.", "A past or invalid date cannot be booked.", "Ein vergangenes oder ungültiges Datum kann nicht gebucht werden.", "Impossible de réserver une date passée ou invalide.", "No se puede reservar una fecha pasada o no válida.", "لا يمكن حجز تاريخ سابق أو غير صالح."],
    ["Kütüphane pazar günü kapalıdır. Başka bir tarih seç.", "The library is closed on Sundays. Choose another date.", "Die Bibliothek ist sonntags geschlossen. Wähle ein anderes Datum.", "La bibliothèque est fermée le dimanche. Choisissez une autre date.", "La biblioteca cierra los domingos. Elige otra fecha.", "المكتبة مغلقة يوم الأحد. اختر تاريخًا آخر."],
    ["09.00–21.00 arasında geçerli bir başlangıç ve bitiş saati seç.", "Choose a valid start and end time between 09:00 and 21:00.", "Wähle eine gültige Start- und Endzeit zwischen 09:00 und 21:00.", "Choisissez des heures valides entre 9h et 21h.", "Elige un inicio y un fin válidos entre las 09:00 y las 21:00.", "اختر وقت بداية ونهاية صالحًا بين 09:00 و21:00."],
    ["Geçmiş bir başlangıç saatine rezervasyon yapılamaz.", "Past start times cannot be booked.", "Vergangene Startzeiten können nicht gebucht werden.", "Impossible de réserver une heure de début passée.", "No se puede reservar una hora de inicio pasada.", "لا يمكن حجز وقت بداية سابق."],
    ["{sayi} saat", "{sayi} h", "{sayi} Std.", "{sayi} h", "{sayi} h", "{sayi} ساعة"],
    ["{sayi} dk", "{sayi} min", "{sayi} Min.", "{sayi} min", "{sayi} min", "{sayi} دقيقة"],
    ["{sayi} gün", "{sayi} days", "{sayi} Tage", "{sayi} jours", "{sayi} días", "{sayi} يوم"],
    ["Başlamasına {zaman}", "Starts in {zaman}", "Beginnt in {zaman}", "Début dans {zaman}", "Comienza en {zaman}", "يبدأ خلال {zaman}"],
    ["Kalan süre: {zaman}", "Time left: {zaman}", "Restzeit: {zaman}", "Temps restant : {zaman}", "Tiempo restante: {zaman}", "الوقت المتبقي: {zaman}"],
    ["Süre doldu", "Time expired", "Zeit abgelaufen", "Temps écoulé", "Tiempo agotado", "انتهى الوقت"],
    ["rezervasyona kapalı", "unavailable", "nicht buchbar", "non réservable", "no reservable", "غير قابل للحجز"],
    ["Bireysel", "Individual", "Einzelplatz", "Individuel", "Individual", "فردي"],
    ["Ortak", "Shared", "Gemeinschaft", "Partagé", "Compartido", "مشترك"],
    ["{kod} {alan} koltuk, {durum}", "{kod} {alan} seat, {durum}", "{kod} {alan}, {durum}", "{kod} place {alan}, {durum}", "{kod} asiento {alan}, {durum}", "{kod} مقعد {alan}، {durum}"],
    ["{alan} çalışma koltuğu", "{alan} study seat", "{alan} Lernplatz", "Place de travail {alan}", "Asiento de estudio {alan}", "مقعد دراسة {alan}"],
    ["Gün içindeki boş saatler: {aralik}", "Available hours: {aralik}", "Freie Zeiten: {aralik}", "Créneaux disponibles : {aralik}", "Horas disponibles: {aralik}", "الأوقات المتاحة: {aralik}"],
    ["30 dakikalık adımlarla istediğin süreyi seçebilirsin.", "Choose your duration in 30-minute increments.", "Wähle die Dauer in 30-Minuten-Schritten.", "Choisissez une durée par tranches de 30 minutes.", "Elige la duración en intervalos de 30 minutos.", "اختر المدة بفواصل 30 دقيقة."],
    ["Müsait zaman aralığı yok.", "No available time slots.", "Keine freien Zeitfenster.", "Aucun créneau disponible.", "No hay franjas disponibles.", "لا توجد أوقات متاحة."],
    ["Bu koltuk seçilen süre içinde dolu.", "This seat is occupied in the selected period.", "Dieser Platz ist im gewählten Zeitraum belegt.", "Cette place est occupée pendant le créneau choisi.", "Este asiento está ocupado durante el período elegido.", "هذا المقعد مشغول خلال الفترة المحددة."],
    ["{alan} çalışma", "{alan} study", "{alan} Lernen", "Travail {alan}", "Estudio {alan}", "دراسة {alan}"],
    ["İptal et", "Cancel", "Stornieren", "Annuler", "Cancelar", "إلغاء"],
    ["{kod} rezervasyonunu iptal et", "Cancel reservation {kod}", "Reservierung {kod} stornieren", "Annuler la réservation {kod}", "Cancelar reserva {kod}", "إلغاء حجز {kod}"],
    ["{sayi} aktif rezervasyon", "{sayi} active reservations", "{sayi} aktive Reservierungen", "{sayi} réservations actives", "{sayi} reservas activas", "{sayi} حجوزات نشطة"],
    ["Rezervasyonlarını görmek için giriş yap.", "Sign in to see your reservations.", "Melde dich an, um deine Buchungen zu sehen.", "Connectez-vous pour voir vos réservations.", "Inicia sesión para ver tus reservas.", "سجّل الدخول لعرض حجوزاتك."],
    ["Rezervasyonlar ve iptal işlemleri kendi hesabın üzerinden yapılır.", "Make and cancel reservations from your own account.", "Buche und storniere über dein eigenes Konto.", "Réservez et annulez depuis votre compte.", "Reserva y cancela desde tu propia cuenta.", "نفّذ الحجوزات والإلغاء من حسابك الخاص."],
    ["Hoş geldin, {ad}.", "Welcome, {ad}.", "Willkommen, {ad}.", "Bienvenue, {ad}.", "Bienvenido, {ad}.", "مرحبًا، {ad}."],
    ["{kod} koltuğundaki rezervasyon süren doldu.", "Your reservation for seat {kod} has ended.", "Deine Reservierung für Platz {kod} ist abgelaufen.", "Votre réservation pour la place {kod} est terminée.", "Tu reserva del asiento {kod} ha terminado.", "انتهى حجزك للمقعد {kod}."],
    ["{sayi} rezervasyonunun süresi doldu.", "{sayi} of your reservations have expired.", "{sayi} deiner Reservierungen sind abgelaufen.", "{sayi} de vos réservations sont terminées.", "{sayi} de tus reservas han vencido.", "انتهت مدة {sayi} من حجوزاتك."],
    ["Koltuk sonraki saatler için yeniden kullanılabilir.", "The seat is available for later time slots.", "Der Platz ist für spätere Zeitfenster wieder verfügbar.", "La place est disponible pour les créneaux suivants.", "El asiento queda disponible para franjas posteriores.", "المقعد متاح للفترات اللاحقة."],
    ["Rezervasyon iptal edildi. Koltuk yeniden boş.", "Reservation cancelled. The seat is free again.", "Reservierung storniert. Der Platz ist wieder frei.", "Réservation annulée. La place est de nouveau libre.", "Reserva cancelada. El asiento vuelve a estar libre.", "تم إلغاء الحجز. المقعد متاح مجددًا."],
    ["Rezervasyon başarıyla iptal edildi.", "Reservation cancelled successfully.", "Reservierung erfolgreich storniert.", "Réservation annulée avec succès.", "Reserva cancelada correctamente.", "تم إلغاء الحجز بنجاح."],
    ["Önce krokiden boş bir koltuk seç.", "First select an available seat on the plan.", "Wähle zuerst einen freien Platz im Plan.", "Sélectionnez d’abord une place libre sur le plan.", "Primero selecciona un asiento libre en el plano.", "اختر أولًا مقعدًا متاحًا على المخطط."],
    ["Rezervasyon oluşturmak için giriş yap.", "Sign in to create a reservation.", "Melde dich an, um zu reservieren.", "Connectez-vous pour créer une réservation.", "Inicia sesión para crear una reserva.", "سجّل الدخول لإنشاء حجز."],
    ["Yer ayırtmak için giriş yapmalısın.", "Sign in to book a seat.", "Melde dich an, um einen Platz zu buchen.", "Connectez-vous pour réserver une place.", "Inicia sesión para reservar un asiento.", "سجّل الدخول لحجز مقعد."],
    ["Seçtiğin koltuk bu süre içinde dolu.", "Your selected seat is occupied in this period.", "Der gewählte Platz ist in diesem Zeitraum belegt.", "La place sélectionnée est occupée pendant ce créneau.", "El asiento seleccionado está ocupado durante este período.", "المقعد المحدد مشغول خلال هذه الفترة."],
    ["Bu saatlerde zaten bir çalışma rezervasyonun var.", "You already have a study reservation at these times.", "Du hast für diese Zeit bereits eine Reservierung.", "Vous avez déjà une réservation à ces heures.", "Ya tienes una reserva de estudio a estas horas.", "لديك حجز دراسة بالفعل خلال هذه الفترة."],
    ["{kod} koltuğu başarıyla ayırtıldı.", "Seat {kod} reserved successfully.", "Platz {kod} erfolgreich gebucht.", "Place {kod} réservée avec succès.", "Asiento {kod} reservado correctamente.", "تم حجز المقعد {kod} بنجاح."],
    ["Rezervasyon oluşturuldu. Hesabım bölümünden inceleyebilirsin.", "Reservation created. Check My account.", "Reservierung erstellt. Siehe Mein Konto.", "Réservation créée. Consultez Mon compte.", "Reserva creada. Consulta Mi cuenta.", "تم إنشاء الحجز. راجع حسابي."],
    ["Giriş yapıldı", "Signed in", "Angemeldet", "Connecté", "Sesión iniciada", "تم تسجيل الدخول"],
    ["Merhaba, {ad}.", "Hello, {ad}.", "Hallo, {ad}.", "Bonjour, {ad}.", "Hola, {ad}.", "مرحبًا، {ad}."],
    ["Hesabından çıkış yaptın.", "You signed out.", "Du hast dich abgemeldet.", "Vous êtes déconnecté.", "Has cerrado sesión.", "تم تسجيل خروجك."],
    ["Adını ve soyadını gir.", "Enter your full name.", "Gib deinen vollständigen Namen ein.", "Saisissez votre nom complet.", "Introduce tu nombre completo.", "أدخل اسمك الكامل."],
    ["Geçerli bir e-posta adresi gir.", "Enter a valid email address.", "Gib eine gültige E-Mail-Adresse ein.", "Saisissez une adresse e-mail valide.", "Introduce un correo electrónico válido.", "أدخل بريدًا إلكترونيًا صالحًا."],
    ["Şifren en az 6 karakter olmalı.", "Your password must have at least 6 characters.", "Dein Passwort muss mindestens 6 Zeichen enthalten.", "Votre mot de passe doit comporter au moins 6 caractères.", "Tu contraseña debe tener al menos 6 caracteres.", "يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل."],
    ["Şifreler birbiriyle eşleşmiyor.", "Passwords do not match.", "Die Passwörter stimmen nicht überein.", "Les mots de passe ne correspondent pas.", "Las contraseñas no coinciden.", "كلمتا المرور غير متطابقتين."],
    ["Bu e-posta zaten kayıtlı.", "This email is already registered.", "Diese E-Mail-Adresse ist bereits registriert.", "Cette adresse e-mail est déjà inscrite.", "Este correo ya está registrado.", "هذا البريد الإلكتروني مسجل بالفعل."],
    ["Kayıt başarılı! Şimdi giriş yapabilirsin.", "Registration successful! You can now sign in.", "Registrierung erfolgreich! Jetzt kannst du dich anmelden.", "Inscription réussie ! Vous pouvez vous connecter.", "¡Registro correcto! Ya puedes iniciar sesión.", "تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول."],
    ["Şifreni gir.", "Enter your password.", "Gib dein Passwort ein.", "Saisissez votre mot de passe.", "Introduce tu contraseña.", "أدخل كلمة المرور."],
    ["E-posta veya şifre yanlış.", "Incorrect email or password.", "Falsche E-Mail-Adresse oder falsches Passwort.", "E-mail ou mot de passe incorrect.", "Correo o contraseña incorrectos.", "البريد الإلكتروني أو كلمة المرور غير صحيحة."],
    ["Giriş başarılı. Hoş geldin, {ad}!", "Sign-in successful. Welcome, {ad}!", "Anmeldung erfolgreich. Willkommen, {ad}!", "Connexion réussie. Bienvenue, {ad} !", "Inicio de sesión correcto. ¡Bienvenido, {ad}!", "تم تسجيل الدخول بنجاح. مرحبًا، {ad}!"],
    ["Giriş başarılı, artık rezervasyonunu oluşturabilirsin.", "Signed in! You can now create your reservation.", "Angemeldet! Du kannst nun reservieren.", "Connexion réussie ! Vous pouvez maintenant réserver.", "¡Sesión iniciada! Ya puedes crear tu reserva.", "تم تسجيل الدخول! يمكنك الآن إنشاء حجزك."],
    ["Bir mesaj konusu seç.", "Choose a message subject.", "Wähle einen Betreff.", "Choisissez un sujet de message.", "Elige un asunto para el mensaje.", "اختر موضوع الرسالة."],
    ["Mesajın en az 10 karakter olmalı.", "Your message must contain at least 10 characters.", "Deine Nachricht muss mindestens 10 Zeichen enthalten.", "Votre message doit contenir au moins 10 caractères.", "Tu mensaje debe tener al menos 10 caracteres.", "يجب أن تحتوي رسالتك على 10 أحرف على الأقل."],
    ["Mesaj veritabanına kaydedildi.", "Form validated. This demo does not send email.", "Formular erfolgreich geprüft. Diese Demo sendet keine E-Mails.", "Formulaire validé. Ce site de démonstration n’envoie pas d’e-mail.", "Formulario validado. Este sitio de demostración no envía correos.", "تم التحقق من النموذج. لا يرسل الموقع التجريبي بريدًا إلكترونيًا."],
    ["Mesaj veritabanına kaydedildi.", "Contact form validated successfully.", "Kontaktformular erfolgreich geprüft.", "Formulaire de contact validé.", "Formulario de contacto validado correctamente.", "تم التحقق من نموذج الاتصال بنجاح."],
    ["Orijinal Türkçe açıklama", "Original Turkish description", "Originalbeschreibung auf Türkisch", "Description originale en turc", "Descripción original en turco", "الوصف التركي الأصلي"],
];
const kitapOzetCevirileri = [
    ["001", "Human relationships, loneliness and memories", "Menschliche Beziehungen, Einsamkeit und Erinnerungen", "Relations humaines, solitude et souvenirs", "Relaciones humanas, soledad y recuerdos", "العلاقات الإنسانية والوحدة والذكريات"],
    ["002", "Life and social conflict in Anatolia", "Leben und soziale Konflikte in Anatolien", "Vie et conflits sociaux en Anatolie", "Vida y conflictos sociales en Anatolia", "الحياة والصراعات الاجتماعية في الأناضول"],
    ["003", "Struggle with oneself and society", "Kampf mit sich selbst und der Gesellschaft", "Lutte avec soi-même et la société", "Lucha con uno mismo y la sociedad", "الصراع مع الذات والمجتمع"],
    ["004", "Time, modernization and society", "Zeit, Modernisierung und Gesellschaft", "Temps, modernisation et société", "Tiempo, modernización y sociedad", "الزمن والتحديث والمجتمع"],
    ["005", "Istanbul, love and inner exploration", "Istanbul, Liebe und innere Suche", "Istanbul, amour et quête intérieure", "Estambul, amor y búsqueda interior", "إسطنبول والحب والبحث الداخلي"],
    ["006", "An exploration of the individual and society", "Erkundung von Individuum und Gesellschaft", "Une exploration de l’individu et de la société", "Exploración del individuo y la sociedad", "استكشاف الفرد والمجتمع"],
    ["007", "A novel about identity and reality", "Ein Roman über Identität und Realität", "Un roman sur l’identité et la réalité", "Una novela sobre identidad y realidad", "رواية عن الهوية والواقع"],
    ["008", "Anatolia, justice and freedom", "Anatolien, Gerechtigkeit und Freiheit", "Anatolie, justice et liberté", "Anatolia, justicia y libertad", "الأناضول والعدالة والحرية"],
    ["009", "Legend, love and traditions", "Legende, Liebe und Traditionen", "Légende, amour et traditions", "Leyenda, amor y tradiciones", "الأسطورة والحب والتقاليد"],
    ["010", "A teacher's journey through Anatolia", "Die Reise einer Lehrerin durch Anatolien", "Le voyage d’une enseignante en Anatolie", "El viaje de una maestra por Anatolia", "رحلة معلمة عبر الأناضول"],
    ["011", "Family and changing values", "Familie und sich wandelnde Werte", "Famille et évolution des valeurs", "Familia y valores cambiantes", "الأسرة والقيم المتغيرة"],
    ["012", "Emotions and the inner world", "Gefühle und die Innenwelt", "Émotions et monde intérieur", "Emociones y mundo interior", "المشاعر والعالم الداخلي"],
    ["013", "Family, passion and social relations", "Familie, Leidenschaft und soziale Beziehungen", "Famille, passions et relations sociales", "Familia, pasiones y relaciones sociales", "الأسرة والعواطف والعلاقات الاجتماعية"],
    ["014", "Dreams, literature and real life", "Träume, Literatur und das wirkliche Leben", "Rêves, littérature et vie réelle", "Sueños, literatura y vida real", "الأحلام والأدب والحياة الواقعية"],
    ["015", "Old Istanbul and social transformation", "Das alte Istanbul und gesellschaftlicher Wandel", "Le vieil Istanbul et la transformation sociale", "El antiguo Estambul y la transformación social", "إسطنبول القديمة والتحول الاجتماعي"],
    ["016", "Anatolia and the relationship between intellectuals and society", "Anatolien und das Verhältnis von Intellektuellen zur Gesellschaft", "Anatolie et relations entre intellectuels et société", "Anatolia y la relación entre intelectuales y sociedad", "الأناضول وعلاقة المثقفين بالمجتمع"],
    ["017", "Change across generations", "Wandel zwischen Generationen", "Évolution entre les générations", "Cambio entre generaciones", "التغير بين الأجيال"],
    ["018", "Stories of people and life in Anatolia", "Menschen und Lebensgeschichten aus Anatolien", "Histoires humaines et de vie en Anatolie", "Historias de personas y vida en Anatolia", "قصص الناس والحياة في الأناضول"],
    ["019", "Small details of everyday life", "Kleine Details des Alltags", "Petits détails du quotidien", "Pequeños detalles de la vida cotidiana", "تفاصيل صغيرة من الحياة اليومية"],
    ["020", "Urban life and portraits of people", "Stadtleben und Menschenporträts", "Vie urbaine et portraits humains", "Vida urbana y retratos humanos", "حياة المدينة وصور الناس"],
    ["021", "Tales of Anatolian people", "Geschichten anatolischer Menschen", "Récits des habitants d’Anatolie", "Relatos del pueblo de Anatolia", "قصص أهل الأناضول"],
    ["022", "The Oghuz oral storytelling tradition", "Die mündliche Erzähltradition der Oghusen", "La tradition orale des Oghuz", "Tradición narrativa oral de los oghuz", "التقاليد الشفوية لشعب الأوغوز"],
    ["023", "Friendship, curiosity and imagination", "Freundschaft, Neugier und Fantasie", "Amitié, curiosité et imagination", "Amistad, curiosidad e imaginación", "الصداقة والفضول والخيال"],
    ["024", "An allegory about power and society", "Eine Allegorie über Macht und Gesellschaft", "Une allégorie du pouvoir et de la société", "Una alegoría sobre poder y sociedad", "رمزية للسلطة والمجتمع"],
    ["025", "A dystopia about freedom and control", "Eine Dystopie über Freiheit und Kontrolle", "Une dystopie sur la liberté et le contrôle", "Una distopía sobre libertad y control", "ديستوبيا عن الحرية والسيطرة"],
    ["026", "Knowledge and freedom of thought", "Wissen und Gedankenfreiheit", "Savoir et liberté de pensée", "Conocimiento y libertad de pensamiento", "المعرفة وحرية الفكر"],
    ["027", "A dystopia about technology and society", "Eine Dystopie über Technik und Gesellschaft", "Une dystopie sur la technologie et la société", "Una distopía sobre tecnología y sociedad", "ديستوبيا عن التكنولوجيا والمجتمع"],
    ["028", "A desert planet and complex worlds", "Ein Wüstenplanet und komplexe Welten", "Une planète désertique et des mondes complexes", "Un planeta desértico y mundos complejos", "كوكب صحراوي وعوالم معقدة"],
    ["029", "Robots and human relationships", "Roboter und menschliche Beziehungen", "Robots et relations humaines", "Robots y relaciones humanas", "الروبوتات والعلاقات الإنسانية"],
    ["030", "The future and galactic civilization", "Die Zukunft und galaktische Zivilisation", "Le futur et la civilisation galactique", "El futuro y la civilización galáctica", "المستقبل والحضارة المجرية"],
    ["031", "Time travel and the future", "Zeitreisen und die Zukunft", "Voyage dans le temps et futur", "Viajes en el tiempo y futuro", "السفر عبر الزمن والمستقبل"],
    ["032", "Encounters with other worlds", "Begegnungen mit anderen Welten", "Rencontres avec d’autres mondes", "Encuentros con otros mundos", "لقاءات مع عوالم أخرى"],
    ["033", "Justice, compassion and transformation", "Gerechtigkeit, Mitgefühl und Wandel", "Justice, compassion et transformation", "Justicia, compasión y transformación", "العدالة والرحمة والتحول"],
    ["034", "Conscience and moral questions", "Gewissen und moralische Fragen", "Conscience et questions morales", "Conciencia y cuestiones morales", "الضمير والأسئلة الأخلاقية"],
    ["035", "The inner world and self-questioning", "Innenwelt und Selbstbefragung", "Monde intérieur et remise en question", "Mundo interior y autoexamen", "العالم الداخلي والتساؤل الذاتي"],
    ["036", "Family and social expectations", "Familie und gesellschaftliche Erwartungen", "Famille et attentes sociales", "Familia y expectativas sociales", "الأسرة والتوقعات الاجتماعية"],
    ["037", "Kindness, love and humanity", "Güte, Liebe und Menschlichkeit", "Bonté, amour et humanité", "Bondad, amor y humanidad", "اللطف والحب والإنسانية"],
    ["038", "Revolution and human lives", "Revolution und menschliche Schicksale", "Révolution et destins humains", "Revolución y vidas humanas", "الثورة وحياة الناس"],
    ["039", "Relationships and social prejudice", "Beziehungen und soziale Vorurteile", "Relations et préjugés sociaux", "Relaciones y prejuicios sociales", "العلاقات والتحيز الاجتماعي"],
    ["040", "Independence and inner strength", "Unabhängigkeit und innere Stärke", "Indépendance et force intérieure", "Independencia y fortaleza interior", "الاستقلال والقوة الداخلية"],
    ["041", "Learning, work and dreams", "Lernen, Arbeit und Träume", "Apprentissage, travail et rêves", "Aprendizaje, esfuerzo y sueños", "التعلم والعمل والأحلام"],
    ["042", "Nature and survival", "Natur und Überleben", "Nature et survie", "Naturaleza y supervivencia", "الطبيعة والبقاء"],
    ["043", "Following your dreams", "Den eigenen Träumen folgen", "Suivre ses rêves", "Seguir tus sueños", "اتباع الأحلام"],
    ["044", "Reflections on people and life", "Gedanken über Menschen und Leben", "Réflexions sur l’être humain et la vie", "Reflexiones sobre las personas y la vida", "تأملات في الإنسان والحياة"],
    ["045", "Justice and the search for an ideal society", "Gerechtigkeit und die Suche nach einer idealen Gesellschaft", "Justice et quête d’une société idéale", "Justicia y búsqueda de una sociedad ideal", "العدالة والبحث عن مجتمع مثالي"],
    ["046", "Stoic thought and everyday life", "Stoisches Denken und Alltag", "Pensée stoïcienne et vie quotidienne", "Pensamiento estoico y vida cotidiana", "الفكر الرواقي والحياة اليومية"],
    ["047", "A fictional introduction to philosophy history", "Ein erzählerischer Einstieg in die Philosophiegeschichte", "Introduction romanesque à l’histoire de la philosophie", "Introducción novelada a la historia de la filosofía", "مدخل قصصي إلى تاريخ الفلسفة"],
    ["048", "Modern physics and the universe", "Moderne Physik und das Universum", "Physique moderne et univers", "Física moderna y universo", "الفيزياء الحديثة والكون"],
    ["049", "Introduction to cosmology and big questions", "Einführung in Kosmologie und große Fragen", "Introduction à la cosmologie et aux grandes questions", "Introducción a la cosmología y las grandes preguntas", "مدخل إلى علم الكون والأسئلة الكبرى"],
    ["050", "Exploring the universe through scientific curiosity", "Das Universum mit wissenschaftlicher Neugier entdecken", "Explorer l’univers avec curiosité scientifique", "Explorar el universo con curiosidad científica", "استكشاف الكون بالفضول العلمي"],
    ["051", "Family, faith and moral questions", "Familie, Glaube und moralische Fragen", "Famille, foi et questions morales", "Familia, fe y cuestiones morales", "الأسرة والإيمان والأسئلة الأخلاقية"],
    ["052", "Kindness and social life", "Güte und gesellschaftliches Leben", "Bonté et vie sociale", "Bondad y vida social", "اللطف والحياة الاجتماعية"],
    ["053", "History, society and human lives", "Geschichte, Gesellschaft und menschliches Leben", "Histoire, société et vies humaines", "Historia, sociedad y vidas humanas", "التاريخ والمجتمع وحياة الإنسان"],
    ["054", "Differences in thought across generations", "Gedankenunterschiede zwischen Generationen", "Différences d’idées entre générations", "Diferencias de pensamiento entre generaciones", "اختلاف الأفكار بين الأجيال"],
    ["055", "Dreams and everyday reality", "Träume und Alltagsrealität", "Rêves et réalité quotidienne", "Sueños y realidad cotidiana", "الأحلام والواقع اليومي"],
    ["056", "Love and social relations", "Liebe und soziale Beziehungen", "Amour et relations sociales", "Amor y relaciones sociales", "الحب والعلاقات الاجتماعية"],
    ["057", "Justice and identity", "Gerechtigkeit und Identität", "Justice et identité", "Justicia e identidad", "العدالة والهوية"],
    ["058", "Friendship and adventure", "Freundschaft und Abenteuer", "Amitié et aventure", "Amistad y aventura", "الصداقة والمغامرة"],
    ["059", "Solitude and adaptation", "Einsamkeit und Anpassung", "Solitude et adaptation", "Soledad y adaptación", "العزلة والتكيف"],
    ["060", "Society and satire", "Gesellschaft und Satire", "Société et satire", "Sociedad y sátira", "المجتمع والسخرية"],
    ["061", "Childhood and social justice", "Kindheit und soziale Gerechtigkeit", "Enfance et justice sociale", "Infancia y justicia social", "الطفولة والعدالة الاجتماعية"],
    ["062", "Growing up and social status", "Erwachsenwerden und sozialer Status", "Grandir et statut social", "Crecimiento y estatus social", "النضج والمكانة الاجتماعية"],
    ["063", "Passion and family relationships", "Leidenschaft und Familienbeziehungen", "Passion et relations familiales", "Pasión y relaciones familiares", "الشغف والعلاقات الأسرية"],
    ["064", "Sisterhood and growing up", "Schwesternschaft und Erwachsenwerden", "Sororité et passage à l’âge adulte", "Hermandad y crecimiento", "الأخوة والنضج"],
    ["065", "Gothic literature and mystery", "Gotische Literatur und Geheimnis", "Littérature gothique et mystère", "Literatura gótica y misterio", "الأدب القوطي والغموض"],
    ["066", "Creation and responsibility", "Schöpfung und Verantwortung", "Création et responsabilité", "Creación y responsabilidad", "الخلق والمسؤولية"],
    ["067", "Submarines and exploration", "U-Boote und Entdeckung", "Sous-marins et exploration", "Submarinos y exploración", "الغواصات والاستكشاف"],
    ["068", "An underground world and adventure", "Eine unterirdische Welt und Abenteuer", "Monde souterrain et aventure", "Mundo subterráneo y aventura", "عالم تحت الأرض ومغامرة"],
    ["069", "Travel and time", "Reisen und Zeit", "Voyage et temps", "Viajes y tiempo", "السفر والزمن"],
    ["070", "Space exploration and engineering", "Raumfahrt und Ingenieurwesen", "Exploration spatiale et ingénierie", "Exploración espacial e ingeniería", "استكشاف الفضاء والهندسة"],
    ["071", "Consciousness and the unknown", "Bewusstsein und das Unbekannte", "Conscience et inconnu", "Conciencia y lo desconocido", "الوعي والمجهول"],
    ["072", "Humor and galactic adventure", "Humor und galaktische Abenteuer", "Humour et aventure galactique", "Humor y aventura galáctica", "الفكاهة والمغامرة المجرية"],
    ["073", "Science, research and resilience", "Wissenschaft, Forschung und Widerstandskraft", "Science, recherche et résilience", "Ciencia, investigación y resiliencia", "العلم والبحث والمرونة"],
    ["074", "Society and freedom", "Gesellschaft und Freiheit", "Société et liberté", "Sociedad y libertad", "المجتمع والحرية"],
    ["075", "Culture and identity", "Kultur und Identität", "Culture et identité", "Cultura e identidad", "الثقافة والهوية"],
    ["076", "Learning and individuality", "Lernen und Individualität", "Apprentissage et individualité", "Aprendizaje e individualidad", "التعلم والتفرد"],
    ["077", "Effort and nature", "Anstrengung und Natur", "Effort et nature", "Esfuerzo y naturaleza", "الجهد والطبيعة"],
    ["078", "Migration and social solidarity", "Migration und soziale Solidarität", "Migration et solidarité sociale", "Migración y solidaridad social", "الهجرة والتضامن الاجتماعي"],
    ["079", "Friendship and hope", "Freundschaft und Hoffnung", "Amitié et espoir", "Amistad y esperanza", "الصداقة والأمل"],
    ["080", "Alienation and identity", "Entfremdung und Identität", "Aliénation et identité", "Alienación e identidad", "الاغتراب والهوية"],
    ["081", "Bureaucracy and uncertainty", "Bürokratie und Unsicherheit", "Bureaucratie et incertitude", "Burocracia e incertidumbre", "البيروقراطية وعدم اليقين"],
    ["082", "Access and authority", "Zugang und Autorität", "Accès et autorité", "Acceso y autoridad", "الوصول والسلطة"],
    ["083", "Memory and unrequited love", "Erinnerung und unerwiderte Liebe", "Mémoire et amour non réciproque", "Memoria y amor no correspondido", "الذاكرة والحب غير المتبادل"],
    ["084", "The mind and resilience", "Geist und Widerstandskraft", "Esprit et résilience", "Mente y resiliencia", "العقل والمرونة"],
    ["085", "Childhood and trust", "Kindheit und Vertrauen", "Enfance et confiance", "Infancia y confianza", "الطفولة والثقة"],
    ["086", "Human dignity and justice", "Menschenwürde und Gerechtigkeit", "Dignité humaine et justice", "Dignidad humana y justicia", "الكرامة الإنسانية والعدالة"],
    ["087", "Justice and social prejudice", "Gerechtigkeit und soziale Vorurteile", "Justice et préjugés sociaux", "Justicia y prejuicios sociales", "العدالة والتحيز الاجتماعي"],
    ["088", "Questions about the meaning of life", "Fragen nach dem Sinn des Lebens", "Questions sur le sens de la vie", "Preguntas sobre el sentido de la vida", "أسئلة عن معنى الحياة"],
    ["089", "Family and the search for meaning", "Familie und Sinnsuche", "Famille et quête de sens", "Familia y búsqueda de significado", "الأسرة والبحث عن المعنى"],
    ["090", "Youth and belonging", "Jugend und Zugehörigkeit", "Jeunesse et appartenance", "Juventud y pertenencia", "الشباب والانتماء"],
    ["091", "Childhood and imagination", "Kindheit und Fantasie", "Enfance et imagination", "Infancia e imaginación", "الطفولة والخيال"],
    ["092", "Friendship and virtue", "Freundschaft und Tugend", "Amitié et vertu", "Amistad y virtud", "الصداقة والفضيلة"],
    ["093", "Virtue and a good life", "Tugend und gutes Leben", "Vertu et vie bonne", "Virtud y buena vida", "الفضيلة والحياة الطيبة"],
    ["094", "Questioning and conscience", "Hinterfragen und Gewissen", "Questionnement et conscience", "Cuestionamiento y conciencia", "التساؤل والضمير"],
    ["095", "Fortune and thought", "Schicksal und Denken", "Fortune et réflexion", "Fortuna y pensamiento", "الحظ والتفكير"],
    ["096", "Society and solidarity", "Gesellschaft und Solidarität", "Société et solidarité", "Sociedad y solidaridad", "المجتمع والتضامن"],
    ["097", "Society and governance", "Gesellschaft und Herrschaft", "Société et gouvernance", "Sociedad y gobernanza", "المجتمع والحكم"],
    ["098", "Evolution and natural selection", "Evolution und natürliche Selektion", "Évolution et sélection naturelle", "Evolución y selección natural", "التطور والانتقاء الطبيعي"],
    ["099", "Genes and evolution", "Gene und Evolution", "Gènes et évolution", "Genes y evolución", "الجينات والتطور"],
    ["100", "Environment and ecology", "Umwelt und Ökologie", "Environnement et écologie", "Medio ambiente y ecología", "البيئة وعلم البيئة"],
];
const dilSozlugu = new Map(arayuzCevirileri.map(function (satir) {
    return [satir[0], satir];
}));
const kitapOzetSozlugu = new Map(kitapOzetCevirileri.map(function (satir) {
    return [satir[0], satir];
}));
let aktifDil = "tr";

function cevir(anahtar, bilgiler = {}) {
    const dizi = dilSozlugu.get(anahtar);
    const sira = dilKodlari.indexOf(aktifDil);
    let sonuc = dizi ? dizi[sira] || anahtar : anahtar;
    // Tekil sayılarda doğal dil bilgisi; Türkçe aynı biçimde kalır.
    const tekilCumleler = {
        en: {"{sayi} kitap bulundu": "{sayi} book found", "{sayi} ödünç kitap": "{sayi} borrowed book", "{sayi} aktif rezervasyon": "{sayi} active reservation", "{sayi} adet": "{sayi} copy", "{sayi} gün": "{sayi} day"},
        de: {"{sayi} kitap bulundu": "{sayi} Buch gefunden", "{sayi} ödünç kitap": "{sayi} ausgeliehenes Buch", "{sayi} aktif rezervasyon": "{sayi} aktive Reservierung", "{sayi} adet": "{sayi} Exemplar", "{sayi} gün": "{sayi} Tag"},
        fr: {"{sayi} kitap bulundu": "{sayi} livre trouvé", "{sayi} ödünç kitap": "{sayi} livre emprunté", "{sayi} aktif rezervasyon": "{sayi} réservation active", "{sayi} adet": "{sayi} exemplaire", "{sayi} gün": "{sayi} jour"},
        es: {"{sayi} kitap bulundu": "{sayi} libro encontrado", "{sayi} ödünç kitap": "{sayi} libro prestado", "{sayi} aktif rezervasyon": "{sayi} reserva activa", "{sayi} adet": "{sayi} ejemplar", "{sayi} gün": "{sayi} día"}
    };
    if (Number(bilgiler.sayi) === 1 && tekilCumleler[aktifDil] && tekilCumleler[aktifDil][anahtar]) {
        sonuc = tekilCumleler[aktifDil][anahtar];
    }
    Object.keys(bilgiler).forEach(function (ad) {
        sonuc = sonuc.replaceAll("{" + ad + "}", String(bilgiler[ad]));
    });
    // Arapça içindeki saat aralıkları soldan sağa okunmalıdır.
    if (aktifDil === "ar") {
        sonuc = sonuc.replace(/\d{1,2}[:.]\d{2}\s*[–-]\s*\d{1,2}[:.]\d{2}/g, function (aralik) {
            return "\u2066" + aralik + "\u2069";
        });
    }
    return sonuc;
}

function kitapOzetiCevir(kart) {
    if (aktifDil === "tr") {
        return kart.dataset.ozetTr;
    }
    const ceviriler = kitapOzetSozlugu.get(kart.dataset.kitap);
    return ceviriler ? ceviriler[dilKodlari.indexOf(aktifDil)] : kart.dataset.ozetTr;
}

// Statik metinler, başlıklar ve erişilebilirlik etiketlerinin özgün
// Türkçe kaynakları saklanır. Dil değişirken kitap adları ve veriler korunur.
const sabitMetinler = [];
const sabitOzellikler = [];

function dilKaynaklariniKaydet() {
    const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let dugum;
    while (dugum = gezgin.nextNode()) {
        const ust = dugum.parentElement;
        if (ust.closest(".kitap-adi, .kitap-yazari, .kitap-kapak-baslik, .kitap-kapak-yazar, .kitap-ozeti, #ana-baslik, #dil-secimi")) {
            continue;
        }
        const yazi = dugum.nodeValue.trim().replace(/\s+/g, " ");
        if (dilSozlugu.has(yazi)) {
            sabitMetinler.push({
                dugum: dugum,
                yazi: yazi,
                once: dugum.nodeValue.match(/^\s*/)[0],
                sonra: dugum.nodeValue.match(/\s*$/)[0]
            });
        }
    }
    document.querySelectorAll("[aria-label], [placeholder], [title], [alt]").forEach(function (oge) {
        ["aria-label", "placeholder", "title", "alt"].forEach(function (ozellik) {
            const deger = oge.getAttribute(ozellik);
            if (deger && dilSozlugu.has(deger)) {
                sabitOzellikler.push({ oge: oge, ozellik: ozellik, yazi: deger });
            }
        });
    });
}


[
  [
    "Bildirimler",
    "Notifications",
    "Benachrichtigungen",
    "Notifications",
    "Notificaciones",
    "الإشعارات"
  ],
  [
    "Sıralama",
    "Sort",
    "Sortierung",
    "Tri",
    "Ordenar",
    "الترتيب"
  ],
  [
    "Katalog sırası",
    "Catalog order",
    "Katalogreihenfolge",
    "Ordre du catalogue",
    "Orden del catálogo",
    "ترتيب الفهرس"
  ],
  [
    "En yüksek puan",
    "Highest rating",
    "Beste Bewertung",
    "Meilleure note",
    "Mejor puntuación",
    "أعلى تقييم"
  ],
  [
    "Salon doluluk grafiği",
    "Seat occupancy",
    "Platzauslastung",
    "Occupation des places",
    "Ocupación de asientos",
    "إشغال المقاعد"
  ],
  [
    "Seçilen tarih ve saatlerdeki rezervasyon yoğunluğu",
    "Reservations for the selected date and hours",
    "Reservierungen für gewähltes Datum und Uhrzeit",
    "Réservations aux date et heures choisies",
    "Reservas en la fecha y horas seleccionadas",
    "الحجوزات في التاريخ والساعات المختارة"
  ],
  [
    "Saatlik doluluk",
    "Hourly occupancy",
    "Stündliche Auslastung",
    "Occupation horaire",
    "Ocupación por hora",
    "الإشغال بالساعة"
  ],
  [
    "Örnek doluluk ve gerçek rezervasyonlar birlikte hesaplanır.",
    "Includes sample occupancy and actual reservations.",
    "Enthält Beispieldaten und tatsächliche Reservierungen.",
    "Comprend des exemples et les réservations réelles.",
    "Incluye datos de ejemplo y reservas reales.",
    "يشمل بيانات تجريبية وحجوزات فعلية."
  ],
  [
    "Okuma geçmişim ve istatistiklerim",
    "My reading history and statistics",
    "Mein Leseverlauf und Statistiken",
    "Mon historique de lecture et statistiques",
    "Mi historial y estadísticas de lectura",
    "سجل القراءة والإحصاءات"
  ],
  [
    "Okuduğun kitapları ve çalışma planını takip et.",
    "Track your books and study plan.",
    "Verfolge Bücher und Lernplan.",
    "Suis tes livres et ton planning.",
    "Sigue tus libros y plan de estudio.",
    "تابع كتبك وخطة دراستك."
  ],
  [
    "Önce giriş yap.",
    "Sign in first.",
    "Bitte zuerst anmelden.",
    "Connecte-toi d’abord.",
    "Inicia sesión primero.",
    "سجل الدخول أولاً."
  ],
  [
    "Yıllık okuma hedefi",
    "Annual reading goal",
    "Jährliches Leseziel",
    "Objectif annuel de lecture",
    "Meta anual de lectura",
    "هدف القراءة السنوي"
  ],
  [
    "Kitap hedefi",
    "Book goal",
    "Bücherziel",
    "Objectif de livres",
    "Meta de libros",
    "هدف الكتب"
  ],
  [
    "Kaydet",
    "Save",
    "Speichern",
    "Enregistrer",
    "Guardar",
    "حفظ"
  ],
  [
    "Ödünç ve iade geçmişi",
    "Loan and return history",
    "Ausleih- und Rückgabeverlauf",
    "Historique des prêts et retours",
    "Historial de préstamos y devoluciones",
    "سجل الاستعارة والإرجاع"
  ],
  [
    "Kitap puanları ve yorumlar",
    "Book ratings and reviews",
    "Buchbewertungen und Rezensionen",
    "Notes et avis des livres",
    "Puntuaciones y reseñas",
    "تقييمات الكتب والمراجعات"
  ],
  [
    "Yorum yazmak için giriş yap.",
    "Sign in to review.",
    "Zum Bewerten anmelden.",
    "Connecte-toi pour commenter.",
    "Inicia sesión para reseñar.",
    "سجل الدخول لكتابة مراجعة."
  ],
  [
    "Puanın",
    "Your rating",
    "Deine Bewertung",
    "Ta note",
    "Tu puntuación",
    "تقييمك"
  ],
  [
    "Yorumun",
    "Your review",
    "Deine Rezension",
    "Ton avis",
    "Tu reseña",
    "مراجعتك"
  ],
  [
    "Sil",
    "Delete",
    "Löschen",
    "Supprimer",
    "Eliminar",
    "حذف"
  ],
  [
    "Tümünü okundu işaretle",
    "Mark all as read",
    "Alle als gelesen markieren",
    "Tout marquer comme lu",
    "Marcar todo como leído",
    "تحديد الكل كمقروء"
  ],
  [
    "{sayi} yorum",
    "{sayi} reviews",
    "{sayi} Rezensionen",
    "{sayi} avis",
    "{sayi} reseñas",
    "{sayi} مراجعات"
  ],
  [
    "Henüz puan yok",
    "Not yet rated",
    "Noch keine Bewertung",
    "Pas encore noté",
    "Sin puntuación",
    "لا تقييم بعد"
  ],
  [
    "Henüz yorum yok.",
    "No reviews yet.",
    "Noch keine Rezensionen.",
    "Aucun avis.",
    "Aún no hay reseñas.",
    "لا مراجعات بعد."
  ],
  [
    "1–5 yıldız ve 3–500 karakterlik yorum gir.",
    "Enter 1–5 stars and a review of 3–500 characters.",
    "1–5 Sterne und eine Rezension mit 3–500 Zeichen eingeben.",
    "Saisis 1–5 étoiles et un avis de 3–500 caractères.",
    "Introduce 1–5 estrellas y una reseña de 3–500 caracteres.",
    "أدخل 1–5 نجوم ومراجعة من 3–500 حرف."
  ],
  [
    "Kaydedildi.",
    "Saved.",
    "Gespeichert.",
    "Enregistré.",
    "Guardado.",
    "تم الحفظ."
  ],
  [
    "Geçerli tarih ve saat seç.",
    "Select a valid date and time.",
    "Wähle gültiges Datum und Uhrzeit.",
    "Choisis une date et heure valides.",
    "Selecciona fecha y hora válidas.",
    "اختر تاريخًا ووقتًا صالحين."
  ],
  [
    "Toplam",
    "Total",
    "Gesamt",
    "Total",
    "Total",
    "الإجمالي"
  ],
  [
    "{sayi}/{toplam} dolu",
    "{sayi}/{toplam} occupied",
    "{sayi}/{toplam} belegt",
    "{sayi}/{toplam} occupées",
    "{sayi}/{toplam} ocupados",
    "{sayi}/{toplam} مشغول"
  ],
  [
    "Okunan kitap",
    "Books read",
    "Gelesene Bücher",
    "Livres lus",
    "Libros leídos",
    "كتب مقروءة"
  ],
  [
    "Bu ay",
    "This month",
    "Diesen Monat",
    "Ce mois",
    "Este mes",
    "هذا الشهر"
  ],
  [
    "Bu yıl",
    "This year",
    "Dieses Jahr",
    "Cette année",
    "Este año",
    "هذا العام"
  ],
  [
    "Tamamlanan rezervasyon süresi",
    "Completed reservation time",
    "Abgeschlossene Reservierungszeit",
    "Durée des réservations terminées",
    "Tiempo de reservas completadas",
    "مدة الحجوزات المكتملة"
  ],
  [
    "İade edilen kitap",
    "Returned books",
    "Zurückgegebene Bücher",
    "Livres rendus",
    "Libros devueltos",
    "كتب معادة"
  ],
  [
    "En çok okunan tür",
    "Most-read genre",
    "Meistgelesenes Genre",
    "Genre le plus lu",
    "Género más leído",
    "النوع الأكثر قراءة"
  ],
  [
    "Henüz okuma geçmişin yok.",
    "No reading history yet.",
    "Noch kein Leseverlauf.",
    "Aucun historique de lecture.",
    "Aún no hay historial.",
    "لا يوجد سجل قراءة بعد."
  ],
  [
    "Okundu işaretini kaldır",
    "Mark as unread",
    "Als ungelesen markieren",
    "Marquer comme non lu",
    "Marcar como no leído",
    "إلغاء علامة القراءة"
  ],
  [
    "Okudum",
    "I read it",
    "Gelesen",
    "J’ai lu",
    "Lo he leído",
    "قرأته"
  ],
  [
    "Henüz bildirimin yok.",
    "No notifications yet.",
    "Noch keine Benachrichtigungen.",
    "Aucune notification.",
    "Aún no hay notificaciones.",
    "لا إشعارات بعد."
  ],
  [
    "Okundu",
    "Mark as read",
    "Als gelesen markieren",
    "Marquer comme lu",
    "Marcar como leído",
    "تحديد كمقروء"
  ],
  [
    "Rezervasyon başladı: {kod}",
    "Reservation started: {kod}",
    "Reservierung begonnen: {kod}",
    "Réservation commencée : {kod}",
    "Reserva iniciada: {kod}",
    "بدأ الحجز: {kod}"
  ],
  [
    "Rezervasyon 15 dakika içinde başlayacak: {kod}",
    "Reservation starts within 15 minutes: {kod}",
    "Reservierung beginnt in 15 Minuten: {kod}",
    "Réservation dans 15 minutes : {kod}",
    "Reserva empieza en 15 minutos: {kod}",
    "يبدأ الحجز خلال 15 دقيقة: {kod}"
  ],
  [
    "Kitap iade hatırlatması: {ad}",
    "Book return reminder: {ad}",
    "Rückgabeerinnerung: {ad}",
    "Rappel de retour : {ad}",
    "Recordatorio de devolución: {ad}",
    "تذكير بإرجاع الكتاب: {ad}"
  ],
  [
    "Mesaj veritabanına kaydedildi.",
    "Message saved in the database.",
    "Nachricht in der Datenbank gespeichert.",
    "Message enregistré dans la base.",
    "Mensaje guardado en la base de datos.",
    "تم حفظ الرسالة في قاعدة البيانات."
  ],
  [
    "Sunucu bağlantısı yok. node sunucu.js ile başlat.",
    "Server offline. Start with node sunucu.js.",
    "Server offline. Mit node sunucu.js starten.",
    "Serveur hors ligne. Lance node sunucu.js.",
    "Servidor desconectado. Inicia node sunucu.js.",
    "الخادم غير متصل. شغّل node sunucu.js."
  ]
].forEach(satir=>dilSozlugu.set(satir[0],satir));

[["Anlık doluluk","Current occupancy","Aktuelle Auslastung","Occupation actuelle","Ocupación actual","الإشغال الحالي"],["Kütüphane kapalı.","Library closed.","Bibliothek geschlossen.","Bibliothèque fermée.","Biblioteca cerrada.","المكتبة مغلقة."]].forEach(satir=>dilSozlugu.set(satir[0],satir));
[["Okuma durumu", "Reading status", "Lesestatus", "Statut de lecture", "Estado de lectura", "حالة القراءة"], ["Tüm okuma durumları", "All reading statuses", "Alle Lesestatus", "Tous les statuts", "Todos los estados", "جميع حالات القراءة"], ["Okumak istiyorum", "Want to read", "Möchte ich lesen", "À lire", "Quiero leer", "أرغب في القراءة"], ["Okuyorum", "Currently reading", "Lese gerade", "En cours", "Leyendo", "أقرأ الآن"], ["Okudum", "Read", "Gelesen", "Lu", "Leído", "قرأته"], ["Henüz okumadım", "Not yet read", "Noch nicht gelesen", "Pas encore lu", "Aún no leído", "لم أقرأ بعد"], ["Kitap sayfasını aç", "Open book page", "Buchseite öffnen", "Ouvrir la page du livre", "Abrir ficha del libro", "افتح صفحة الكتاب"], ["Google Books değerlendirmesi", "Google Books rating", "Google Books Bewertung", "Note Google Books", "Valoración de Google Books", "تقييم كتب Google"], ["Google Books'ta incele", "View on Google Books", "Auf Google Books ansehen", "Voir sur Google Books", "Ver en Google Books", "عرض على كتب Google"], ["Google Books yorum metinlerini sunmaz. Sitemizin yorumları aşağıdadır.", "Google Books does not provide review text. Our community reviews are below.", "Google Books liefert keine Rezensionstexte. Unsere Rezensionen stehen unten.", "Google Books ne fournit pas le texte des avis. Les avis de notre communauté sont ci-dessous.", "Google Books no ofrece textos de reseñas. Las reseñas de nuestra comunidad están abajo.", "لا توفر كتب Google نصوص المراجعات. مراجعات مجتمعنا أدناه."], ["Okuma durumum", "My reading status", "Mein Lesestatus", "Mon statut de lecture", "Mi estado de lectura", "حالة القراءة الخاصة بي"], ["Okuma listem", "My reading list", "Meine Leseliste", "Ma liste de lecture", "Mi lista de lectura", "قائمة القراءة الخاصة بي"], ["Henüz okuma listen yok.", "Your reading list is empty.", "Deine Leseliste ist leer.", "Ta liste de lecture est vide.", "Tu lista de lectura está vacía.", "قائمة القراءة فارغة."], ["Kapak bulunamadı", "Cover unavailable", "Kein Cover verfügbar", "Couverture indisponible", "Portada no disponible", "الغلاف غير متوفر"], ["Kapak aranıyor…", "Finding cover…", "Cover wird gesucht…", "Recherche de couverture…", "Buscando portada…", "جارٍ البحث عن الغلاف…"], ["Kaynaklar aranıyor…", "Searching sources…", "Quellen werden gesucht…", "Recherche des sources…", "Buscando fuentes…", "جارٍ البحث عن المصادر…"], ["Google Books puanı mevcut değil.", "Google Books rating unavailable.", "Keine Google Books Bewertung verfügbar.", "Note Google Books indisponible.", "Valoración de Google Books no disponible.", "تقييم كتب Google غير متوفر."], ["{sayi} değerlendirme", "{sayi} ratings", "{sayi} Bewertungen", "{sayi} évaluations", "{sayi} valoraciones", "{sayi} تقييمات"], ["{sayi} sayfa", "{sayi} pages", "{sayi} Seiten", "{sayi} pages", "{sayi} páginas", "{sayi} صفحات"], ["Üyelik bilgileri bu yerel veritabanında saklanır.", "Accounts are stored in this local database.", "Konten werden in dieser lokalen Datenbank gespeichert.", "Les comptes sont stockés dans cette base locale.", "Las cuentas se guardan en esta base local.", "تُحفظ الحسابات في قاعدة البيانات المحلية هذه."], ["Kataloğa dön", "Back to catalog", "Zurück zum Katalog", "Retour au catalogue", "Volver al catálogo", "العودة إلى الفهرس"], ["Kitap hakkında", "About the book", "Über das Buch", "À propos du livre", "Sobre el libro", "حول الكتاب"], ["Kaynak bilgileri", "Source details", "Quelleninformationen", "Informations sur les sources", "Datos de la fuente", "معلومات المصدر"], ["Kütüphane bilgileri", "Library details", "Bibliotheksinformationen", "Informations de la bibliothèque", "Información de la biblioteca", "معلومات المكتبة"], ["Kişisel kitaplığım", "My bookshelf", "Mein Bücherregal", "Ma bibliothèque personnelle", "Mi biblioteca personal", "مكتبتي الشخصية"], ["Site yorumları", "Community reviews", "Community-Rezensionen", "Avis de la communauté", "Reseñas de la comunidad", "مراجعات المجتمع"], ["Yorum yazmak, ödünç almak ve okumalarını kaydetmek için giriş yap.", "Sign in to review, borrow and track reading.", "Melde dich an, um zu bewerten, auszuleihen und zu lesen.", "Connecte-toi pour commenter, emprunter et suivre tes lectures.", "Inicia sesión para reseñar, pedir prestado y registrar lecturas.", "سجل الدخول للمراجعة والاستعارة وتسجيل القراءة."], ["Önceki kitap", "Previous book", "Vorheriges Buch", "Livre précédent", "Libro anterior", "الكتاب السابق"], ["Sonraki kitap", "Next book", "Nächstes Buch", "Livre suivant", "Libro siguiente", "الكتاب التالي"], ["Kapak kaynağı", "Cover source", "Coverquelle", "Source de la couverture", "Fuente de la portada", "مصدر الغلاف"], ["Dış kaynak baskı bilgileri", "External edition information", "Externe Ausgabeinformationen", "Informations d'édition externes", "Datos de edición externos", "معلومات الطبعة الخارجية"], ["Geçersiz okuma durumu.", "Invalid reading status.", "Ungültiger Lesestatus.", "Statut de lecture invalide.", "Estado de lectura no válido.", "حالة قراءة غير صالحة."], ["Sunucu bağlantısı kurulamadı.", "Could not connect to server.", "Serververbindung fehlgeschlagen.", "Connexion au serveur impossible.", "No se pudo conectar al servidor.", "تعذر الاتصال بالخادم."], ["Yayınevi", "Publisher", "Verlag", "Éditeur", "Editorial", "الناشر"], ["Yayın tarihi", "Publication date", "Erscheinungsdatum", "Date de publication", "Fecha de publicación", "تاريخ النشر"], ["Sayfa sayısı", "Page count", "Seitenzahl", "Nombre de pages", "Número de páginas", "عدد الصفحات"], ["İnternet kaynağı geçici olarak kullanılamıyor.", "Online source temporarily unavailable.", "Onlinequelle vorübergehend nicht verfügbar.", "Source en ligne temporairement indisponible.", "Fuente en línea temporalmente no disponible.", "المصدر عبر الإنترنت غير متاح مؤقتًا."]].forEach(satir=>dilSozlugu.set(satir[0],satir));

dilKaynaklariniKaydet();


const uyeler = [];
let sunucuVerisi = {yorumlar:[],gecmis:[],tamamlanan:[],bildirimler:[],favoriler:[],okumaDurumlari:[],hedef:12};
let veriYuklendi = false;
let islemSuruyor = false;
async function apiIstek(ad, veri) {
    const cevap = await fetch("/api/"+ad, veri === undefined ? {cache:"no-store"} : {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(veri)});
    const sonuc = await cevap.json();
    if (!cevap.ok) throw new Error(sonuc.hata || "Sunucu hatası.");
    return sonuc;
}
function sunucuVerisiniUygula(veri) {
    sunucuVerisi = veri;
    girisYapan = veri.uye;
    rezervasyonlar.splice(0, rezervasyonlar.length, ...veri.rezervasyonlar);
    oduncler.splice(0, oduncler.length, ...veri.oduncler);
    if(girisYapan) kitapKartlari.forEach(kart=>{
        const secili=veri.favoriler.includes(kart.dataset.kitap);
        const dugme=kart.querySelector(".favori-dugme");
        dugme.setAttribute("aria-pressed",String(secili));dugme.textContent=secili?"♥":"♡";
    });
    katalogGuncelle();koltuklariGuncelle();uyelikMenuGuncelle();ekranlariGuncelle();
}
async function sunucuIslemi(ad, veri, mesajAlani) {
    while(islemSuruyor)await new Promise(cozum=>setTimeout(cozum,40));
    islemSuruyor=true;
    try {
        const sonuc=await apiIstek(ad,veri);
        if(sonuc.rezervasyonlar)sunucuVerisiniUygula(sonuc);
        return true;
    } catch(hata) {
        if(mesajAlani)mesajGoster(mesajAlani,hata.message,"hata");
        bildirimGoster(hata.message);return false;
    } finally {islemSuruyor=false;}
}

let girisYapan = null;

// ---------- Ortak yardımcılar ----------

function bul(kimlik) {
    return document.getElementById(kimlik);
}

function yerelTarih(deger) {
    const yil = deger.getFullYear();
    const ay = String(deger.getMonth() + 1).padStart(2, "0");
    const gun = String(deger.getDate()).padStart(2, "0");
    return yil + "-" + ay + "-" + gun;
}

function tarihYaz(tarih) {
    if (!tarih) {
        return "—";
    }
    const parcalar = tarih.split("-");
    if (aktifDil === "tr") {
        return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
    }
    const yereller = { en: "en-GB", de: "de-DE", fr: "fr-FR", es: "es-ES", ar: "ar-EG-u-nu-latn" };
    return new Intl.DateTimeFormat(yereller[aktifDil], {
        day: "2-digit", month: "2-digit", year: "numeric"
    }).format(new Date(tarih + "T12:00:00"));
}

function tarihGecerliMi(tarih) {
    if (!tarih || tarih < yerelTarih(new Date())) {
        return false;
    }
    const deger = new Date(tarih + "T12:00:00");
    return !Number.isNaN(deger.getTime()) && yerelTarih(deger) === tarih;
}

function pazarMi(tarih) {
    return new Date(tarih + "T12:00:00").getDay() === 0;
}

function epostaGecerliMi(eposta) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta);
}

function aramaYazisi(metin) {
    return metin.toLocaleLowerCase("tr-TR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .trim();
}

function mesajGoster(kimlik, metin, tur, bilgiler = {}) {
    const alan = bul(kimlik);
    alan.dataset.ceviriAnahtari = metin;
    alan.dataset.ceviriBilgileri = JSON.stringify(bilgiler);
    alan.textContent = cevir(metin, bilgiler);
    alan.classList.remove("hata", "basarili");
    if (tur) {
        alan.classList.add(tur);
    }
}

let bildirimZamani;

function bildirimGoster(metin, bilgiler = {}) {
    const alan = bul("bildirim-metin");
    alan.dataset.ceviriAnahtari = metin;
    alan.dataset.ceviriBilgileri = JSON.stringify(bilgiler);
    alan.textContent = cevir(metin, bilgiler);
    bul("bildirim").hidden = false;
    clearTimeout(bildirimZamani);
    bildirimZamani = setTimeout(function () {
        bul("bildirim").hidden = true;
    }, 4500);
}

bul("bildirim-kapat").addEventListener("click", function () {
    bul("bildirim").hidden = true;
    clearTimeout(bildirimZamani);
});

function alanHatasi(alan) {
    alan.classList.add("hatali");
    alan.setAttribute("aria-invalid", "true");
    alan.focus();
}

function hatalariTemizle(form) {
    const alanlar = form.querySelectorAll(".hatali");
    alanlar.forEach(function (alan) {
        alan.classList.remove("hatali");
        alan.removeAttribute("aria-invalid");
    });
}

document.querySelectorAll("input, textarea, select").forEach(function (alan) {
    alan.addEventListener("input", function () {
        alan.classList.remove("hatali");
        alan.removeAttribute("aria-invalid");
    });
});

bul("yil").textContent = new Date().getFullYear();

// ---------- Menü ve tema ----------

const menuDugme = bul("menu-dugme");
const siteMenu = bul("site-menu");

menuDugme.addEventListener("click", function () {
    const acik = siteMenu.classList.toggle("acik");
    menuDugme.setAttribute("aria-expanded", String(acik));
    menuDugme.setAttribute("aria-label", cevir(acik ? "Menüyü kapat" : "Menüyü aç"));
});

document.querySelectorAll(".menu-baglanti").forEach(function (baglanti) {
    baglanti.addEventListener("click", function () {
        document.querySelectorAll(".menu-baglanti").forEach(function (diger) {
            diger.classList.remove("etkin");
        });
        baglanti.classList.add("etkin");
        siteMenu.classList.remove("acik");
        menuDugme.setAttribute("aria-expanded", "false");
        menuDugme.setAttribute("aria-label", cevir("Menüyü aç"));
    });
});

function temaGuncelle(karanlik) {
    document.body.classList.toggle("karanlik", karanlik);
    bul("tema-simgesi").textContent = karanlik ? "☀" : "☾";
    const aciklama = cevir(karanlik ? "Aydınlık temaya geç" : "Karanlık temaya geç");
    bul("tema-dugmesi").setAttribute("aria-label", aciklama);
    bul("tema-dugmesi").title = aciklama;
}

bul("tema-dugmesi").addEventListener("click", function () {
    temaGuncelle(!document.body.classList.contains("karanlik"));
});

// ---------- Kitap kataloğu ve ödünç işlemleri ----------

const kitapKartlari = Array.from(document.querySelectorAll(".kitap-kart"));
kitapKartlari.forEach(function (kart) {
    kart.dataset.ozetTr = kart.querySelector(".kitap-ozeti").textContent;
});
const aramaAlani = bul("kitap-arama");
const turSecimi = bul("tur-secimi");
const stokSecimi = bul("stok-secimi");
const favoriFiltre = bul("favori-filtre");
const sayfaBoyutu = 12;
const oduncler = [];
let siradakiOdunc = 1;
let mevcutSayfa = 1;
let sadeceFavoriler = false;
let sonFiltrelenenSayisi = kitapKartlari.length;
let incelenenKitap = null;
let bekleyenKitap = null;

function kitapMusaitAdet(kart) {
    const oduncAdet = oduncler.filter(function (odunc) {
        return odunc.kitap === kart.dataset.kitap;
    }).length;
    return Math.max(0, Number(kart.dataset.mevcut) - oduncAdet);
}

function kitabinAciklamalari(kart) {
    return {
        kod: kart.dataset.kitap,
        ad: kart.querySelector(".kitap-adi").textContent,
        yazar: kart.querySelector(".kitap-yazari").textContent,
        ozet: kart.querySelector(".kitap-ozeti").textContent,
        detay: kart.dataset.detay,
        raf: kart.dataset.raf,
        tur: kart.dataset.tur,
        stok: Number(kart.dataset.stok),
        mevcut: kitapMusaitAdet(kart)
    };
}

function kitabiFiltrele(kart) {
    const kitap = kitabinAciklamalari(kart);
    const aranan = aramaYazisi(aramaAlani.value);
    const aramaMetni = aramaYazisi(kitap.ad + " " + kitap.yazar + " " + kitap.raf);
    const aramaUyumu = aramaMetni.includes(aranan);
    const turUyumu = turSecimi.value === "tumu" || kitap.tur === turSecimi.value;
    const favoriUyumu = !sadeceFavoriler ||
        kart.querySelector(".favori-dugme").getAttribute("aria-pressed") === "true";
    const stokUyumu = stokSecimi.value === "tumu" ||
        (stokSecimi.value === "musait" && kitap.mevcut > 0) ||
        (stokSecimi.value === "tukenmis" && kitap.mevcut === 0);
    const durum=bul("okuma-filtre").value;
    const okumaUyumu=durum==="tumu"||(girisYapan&&kitapOkumaDurumu(kitap.kod)===durum);
    return aramaUyumu && turUyumu && favoriUyumu && stokUyumu && okumaUyumu;
}

function katalogGuncelle() {
    kitapKartlari.forEach(function (kart) {
        const mevcut = kitapMusaitAdet(kart);
        const durum = kart.querySelector(".kitap-durum");
        kart.querySelector(".kitap-stok").textContent = mevcut
            ? cevir("{mevcut}/{stok} adet müsait", {mevcut: mevcut, stok: kart.dataset.stok})
            : cevir("Şu an tükenmiş");
        kart.querySelector(".kitap-raf").textContent = cevir("Raf:") + " " + kart.dataset.raf;
        kart.querySelector(".kitap-ozeti").textContent = kitapOzetiCevir(kart);
        const tam=kart.querySelector(".kitap-tam-baglanti");if(tam)tam.href=kitapSayfaAdresi(kart.dataset.kitap);
        const favori = kart.querySelector(".favori-dugme");
        const ad = kart.querySelector(".kitap-adi").textContent;
        favori.setAttribute("aria-label", cevir(favori.getAttribute("aria-pressed") === "true"
            ? "{ad} favorilerden çıkar" : "{ad} favorilere ekle", {ad: ad}));
        durum.classList.toggle("tukenmis", mevcut === 0);
    });

    const filtrelenen = kitapKartlari.filter(kitabiFiltrele);
    if(bul("puan-sirala").value==="puan")filtrelenen.sort((a,b)=>kitapPuani(b.dataset.kitap)-kitapPuani(a.dataset.kitap));
    filtrelenen.forEach(kart=>bul("kitap-izgara").append(kart));
    kitapKartlari.forEach(kart=>{kart.querySelector(".kitap-puan").textContent=puanYaz(kart.dataset.kitap);const durum=kart.querySelector(".kitap-okuma-durum");durum.hidden=!girisYapan;durum.textContent=cevir(okumaEtiketi(kitapOkumaDurumu(kart.dataset.kitap)));});
    sonFiltrelenenSayisi = filtrelenen.length;
    const toplamSayfa = Math.max(1, Math.ceil(filtrelenen.length / sayfaBoyutu));
    mevcutSayfa = Math.min(mevcutSayfa, toplamSayfa);
    mevcutSayfa = Math.max(1, mevcutSayfa);
    const ilkKitap = (mevcutSayfa - 1) * sayfaBoyutu;
    const gorunenler = filtrelenen.slice(ilkKitap, ilkKitap + sayfaBoyutu);

    kitapKartlari.forEach(function (kart) {
        kart.hidden = !gorunenler.includes(kart);
    });

    bul("kitap-sayisi").textContent = cevir("{sayi} kitap bulundu", {sayi: filtrelenen.length});
    bul("kitap-bos").hidden = filtrelenen.length !== 0;
    bul("kitap-sayfalama").hidden = filtrelenen.length === 0;
    bul("sayfa-bilgi").textContent = mevcutSayfa + " / " + toplamSayfa;
    bul("onceki-sayfa").disabled = mevcutSayfa <= 1;
    bul("sonraki-sayfa").disabled = mevcutSayfa >= toplamSayfa;
}

function filtreyiYenile() {
    mevcutSayfa = 1;
    katalogGuncelle();
}

aramaAlani.addEventListener("input", filtreyiYenile);
turSecimi.addEventListener("change", filtreyiYenile);
stokSecimi.addEventListener("change", filtreyiYenile);

favoriFiltre.addEventListener("click", function () {
    sadeceFavoriler = !sadeceFavoriler;
    favoriFiltre.setAttribute("aria-pressed", String(sadeceFavoriler));
    favoriFiltre.textContent = cevir(sadeceFavoriler ? "♥ Favorilerim" : "♡ Favorilerim");
    filtreyiYenile();
});

bul("filtre-temizle").addEventListener("click", function () {
    aramaAlani.value = "";
    turSecimi.value = "tumu";
    stokSecimi.value = "tumu";
    bul("puan-sirala").value = "normal";
    bul("okuma-filtre").value = "tumu";
    sadeceFavoriler = false;
    favoriFiltre.setAttribute("aria-pressed", "false");
    favoriFiltre.textContent = cevir("♡ Favorilerim");
    filtreyiYenile();
});

bul("onceki-sayfa").addEventListener("click", function () {
    if (mevcutSayfa > 1) {
        mevcutSayfa--;
        katalogGuncelle();
    }
});

bul("sonraki-sayfa").addEventListener("click", function () {
    if (mevcutSayfa < Math.ceil(sonFiltrelenenSayisi / sayfaBoyutu)) {
        mevcutSayfa++;
        katalogGuncelle();
    }
});

function iadeTarihiHesapla() {
    const gun = new Date();
    gun.setDate(gun.getDate() + 14);
    return yerelTarih(gun);
}

function benimOduncum(kod) {
    if (!girisYapan) {
        return null;
    }
    return oduncler.find(function (odunc) {
        return odunc.kitap === kod && odunc.uye === girisYapan.eposta;
    });
}

function kitapDetayiGuncelle() {
    if (!incelenenKitap) {
        return;
    }
    const kitap = kitabinAciklamalari(incelenenKitap);
    const odunc = benimOduncum(kitap.kod);
    bul("kitap-modal-baslik").textContent = kitap.ad;
    bul("kitap-modal-yazar").textContent = kitap.yazar;
    bul("kitap-modal-tur").textContent = cevir(kitap.tur);
    bul("kitap-modal-ozet").textContent = aktifDil === "tr" ? kitap.detay : kitapOzetiCevir(incelenenKitap);
    bul("kitap-modal-orijinal").textContent = kitap.detay;
    bul("kitap-modal-orijinal-kutu").hidden = aktifDil === "tr";
    bul("kitap-modal-raf").textContent = kitap.raf;
    bul("kitap-modal-stok").textContent = cevir("{sayi} adet", {sayi: kitap.stok});
    bul("kitap-modal-mevcut").textContent = cevir("{sayi} adet", {sayi: kitap.mevcut});
    bul("kitap-modal-iade").textContent = tarihYaz(odunc ? odunc.iade : iadeTarihiHesapla());
    bul("kitap-modal-uyari").textContent = cevir(odunc
        ? "Bu kitabı zaten ödünç aldın. Hesabım bölümünden iade edebilirsin."
        : kitap.mevcut === 0
            ? "Bu kitabın tüm nüshaları şu an ödünçte."
            : !girisYapan
                ? "Ödünç almak için giriş yapmalısın."
                : "Kitabı 14 gün boyunca ücretsiz ödünç alabilirsin.");
    bul("kitap-odunc-al").disabled = kitap.mevcut === 0 || Boolean(odunc);
    bul("kitap-odunc-al").textContent = cevir(odunc
        ? "Ödünç alındı"
        : kitap.mevcut === 0 ? "Müsait nüsha yok" : "Ödünç al");
}

function kitapDetayiAc(kart) {
    incelenenKitap = kart;
    yorumlariGuncelle(true);
    mesajGoster("odunc-mesaj", "", "");
    kitapDetayiGuncelle();
    modalKaynakGuncelle(kart);
    if (!bul("kitap-pencere").open) {
        bul("kitap-pencere").showModal();
    }
}

kitapKartlari.forEach(function (kart) {
    const favoriDugme = kart.querySelector(".favori-dugme");
    const detayDugme = kart.querySelector(".kitap-detay");

    favoriDugme.addEventListener("click", async function () {
        const secili = favoriDugme.getAttribute("aria-pressed") === "true";
        const kitap = kitabinAciklamalari(kart);
        if(girisYapan && !await sunucuIslemi("favori",{kitap:kitap.kod,secili:!secili}))return;
        favoriDugme.setAttribute("aria-pressed", String(!secili));
        favoriDugme.textContent = secili ? "♡" : "♥";
        favoriDugme.setAttribute("aria-label",
            cevir(secili ? "{ad} favorilere ekle" : "{ad} favorilerden çıkar", {ad: kitap.ad}));
        bildirimGoster(secili ? "Kitap favorilerden çıkarıldı." : "Kitap favorilerine eklendi.");
        katalogGuncelle();
    });

    const kapak=kart.querySelector(".kitap-kapak");
    kapak.tabIndex=0;kapak.setAttribute("role","button");kapak.addEventListener("click",()=>kitapDetayiAc(kart));kapak.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();kitapDetayiAc(kart);}});
    detayDugme.addEventListener("click", function () {
        kitapDetayiAc(kart);
    });
});

function oduncListesiniGuncelle() {
    const liste = bul("odunc-listesi");
    const benimKitaplarim = girisYapan
        ? oduncler.filter(function (odunc) { return odunc.uye === girisYapan.eposta; })
        : [];
    liste.replaceChildren();
    benimKitaplarim.forEach(function (odunc) {
        const satir = document.createElement("article");
        satir.className = "rezervasyon-satir odunc-satir";

        const kod = document.createElement("div");
        kod.className = "rezervasyon-koltuk";
        kod.textContent = "KA-" + odunc.kitap;

        const bilgi = document.createElement("div");
        const baslik = document.createElement("h3");
        baslik.textContent = odunc.ad;
        const yazar = document.createElement("p");
        yazar.textContent = odunc.yazar + " · " + odunc.raf;
        bilgi.append(baslik, yazar);

        const zaman = document.createElement("div");
        const tarih = document.createElement("h3");
        tarih.textContent = cevir("İade: {tarih}", {tarih: tarihYaz(odunc.iade)});
        const alis = document.createElement("p");
        alis.textContent = cevir("Alış: {tarih}", {tarih: tarihYaz(odunc.alis)});
        zaman.append(tarih, alis);

        const iadeDugme = document.createElement("button");
        iadeDugme.type = "button";
        iadeDugme.className = "dugme rezervasyon-iptal";
        iadeDugme.textContent = cevir("İade et");
        iadeDugme.setAttribute("aria-label", cevir("{ad} kitabını iade et", {ad: odunc.ad}));
        iadeDugme.addEventListener("click", function () {
            kitapIadeEt(odunc.numara);
        });
        satir.append(kod, bilgi, zaman, iadeDugme);
        liste.append(satir);
    });

    bul("odunc-bos").hidden = benimKitaplarim.length !== 0;
    bul("odunc-sayisi").textContent = cevir("{sayi} ödünç kitap", {sayi: benimKitaplarim.length});
    bul("odunc-bos-baslik").textContent = cevir(girisYapan
        ? "Henüz ödünç kitap yok."
        : "Ödünç aldığın kitapları görmek için giriş yap.");
    bul("odunc-bos-metin").textContent = cevir(girisYapan
        ? "Katalogdaki kitapları incele ve müsait olanları ödünç al."
        : "Katalogu herkes inceleyebilir; ödünç ve iade işlemleri üyeler içindir.");
}

async function kitapIadeEt(numara) {
    if (!girisYapan) {
        uyelikAc("giris");
        return;
    }
    const sira = oduncler.findIndex(function (odunc) {
        return odunc.numara === numara && odunc.uye === girisYapan.eposta;
    });
    if (sira < 0) {
        return;
    }
    const ad = oduncler[sira].ad;
    if(!await sunucuIslemi("iade",{numara:numara}))return;
    katalogGuncelle();
    kitapDetayiGuncelle();
    oduncListesiniGuncelle();
    bildirimGoster("{ad} iade edildi. Stok bilgisi güncellendi.", {ad: ad});
}

bul("kitap-odunc-al").addEventListener("click", async function () {
    if (!incelenenKitap) {
        return;
    }
    if (!girisYapan) {
        bekleyenKitap = incelenenKitap;
        bul("kitap-pencere").close();
        uyelikAc("giris");
        mesajGoster("giris-mesaj", "Kitabı ödünç almak için önce giriş yap.", "hata");
        return;
    }
    const kitap = kitabinAciklamalari(incelenenKitap);
    if (kitap.mevcut <= 0 || benimOduncum(kitap.kod)) {
        mesajGoster("odunc-mesaj", "Bu kitabı şu an ödünç alamazsın.", "hata");
        kitapDetayiGuncelle();
        return;
    }

    if(!await sunucuIslemi("odunc",{kitap:kitap.kod},"odunc-mesaj"))return;

    katalogGuncelle();
    kitapDetayiGuncelle();
    oduncListesiniGuncelle();
    mesajGoster("odunc-mesaj", "Kitap başarıyla ödünç alındı.", "basarili");
    bildirimGoster("{ad} ödünç alındı. Hesabım bölümünü inceleyebilirsin.", {ad: kitap.ad});
});

katalogGuncelle();
oduncListesiniGuncelle();

// ---------- Çalışma salonu ve esnek rezervasyon ----------

const tarihAlani = bul("rezervasyon-tarihi");
const baslangicAlani = bul("rezervasyon-baslangic");
const bitisAlani = bul("rezervasyon-bitis");
const koltuklar = Array.from(document.querySelectorAll(".koltuk"));
const katKoltuklari = {
    "1": koltuklar.filter(function (koltuk) { return koltuk.dataset.kat === "1"; }),
    "2": koltuklar.filter(function (koltuk) { return koltuk.dataset.kat === "2"; })
};
let aktifKat = "1";
const koltukPencere = bul("koltuk-pencere");
const pencereTarih = bul("pencere-tarih");
const pencereBaslangic = bul("pencere-baslangic");
const pencereBitis = bul("pencere-bitis");
let bekleyenKoltuk = false;
const rezervasyonlar = [];
let seciliKoltuk = null;
let siradakiRezervasyon = 1;

function saatDakika(saat) {
    const parcalar = saat.split(":");
    return Number(parcalar[0]) * 60 + Number(parcalar[1]);
}

function dakikaSaat(dakika) {
    return String(Math.floor(dakika / 60)).padStart(2, "0") + ":" +
        String(dakika % 60).padStart(2, "0");
}

function sureYaz(dakika) {
    if (dakika <= 0 || Number.isNaN(dakika)) {
        return "—";
    }
    const saat = Math.floor(dakika / 60);
    const kalan = dakika % 60;
    return (saat ? cevir("{sayi} saat", {sayi: saat}) : "") +
        (saat && kalan ? " " : "") + (kalan ? cevir("{sayi} dk", {sayi: kalan}) : "");
}

function aralikCakisiyor(birBas, birBit, ikiBas, ikiBit) {
    return saatDakika(birBas) < saatDakika(ikiBit) &&
        saatDakika(birBit) > saatDakika(ikiBas);
}

function suAnDakika() {
    const suAn = new Date();
    return suAn.getHours() * 60 + suAn.getMinutes() + suAn.getSeconds() / 60;
}

function ilkRezervasyonTarihi() {
    const gun = new Date();
    const bugun = yerelTarih(gun);
    tarihAlani.min = bugun;
    if (gun.getDay() === 0 || suAnDakika() > 20 * 60 + 30) {
        gun.setDate(gun.getDate() + 1);
        while (gun.getDay() === 0) {
            gun.setDate(gun.getDate() + 1);
        }
    }
    tarihAlani.value = yerelTarih(gun);
    const ilkDakika = tarihAlani.value === bugun
        ? Math.max(9 * 60, Math.ceil(suAnDakika() / 30) * 30)
        : 9 * 60;
    baslangicAlani.value = dakikaSaat(ilkDakika);
    bitisAlani.value = dakikaSaat(Math.min(21 * 60, ilkDakika + 60));
}

function saatSecenekleriGuncelle() {
    const bugun = tarihAlani.value === yerelTarih(new Date());
    Array.from(baslangicAlani.options).forEach(function (secenek) {
        secenek.disabled = bugun && saatDakika(secenek.value) < suAnDakika();
    });

    if (baslangicAlani.selectedOptions[0] && baslangicAlani.selectedOptions[0].disabled) {
        const ilk = Array.from(baslangicAlani.options).find(function (secenek) {
            return !secenek.disabled;
        });
        if (ilk) {
            baslangicAlani.value = ilk.value;
        }
    }

    Array.from(bitisAlani.options).forEach(function (secenek) {
        secenek.disabled = saatDakika(secenek.value) <= saatDakika(baslangicAlani.value);
    });
    if (saatDakika(bitisAlani.value) <= saatDakika(baslangicAlani.value) ||
        !bitisAlani.value) {
        bitisAlani.value = dakikaSaat(Math.min(21 * 60, saatDakika(baslangicAlani.value) + 60));
    }
}

function girdininHatasi() {
    const tarih = tarihAlani.value;
    const bas = baslangicAlani.value;
    const bit = bitisAlani.value;
    if (!tarihGecerliMi(tarih)) {
        return "Geçmiş veya geçersiz bir tarihe rezervasyon yapılamaz.";
    }
    if (pazarMi(tarih)) {
        return "Kütüphane pazar günü kapalıdır. Başka bir tarih seç.";
    }
    if (!bas || !bit || saatDakika(bas) < 9 * 60 || saatDakika(bit) > 21 * 60 ||
        saatDakika(bas) >= saatDakika(bit)) {
        return "09.00–21.00 arasında geçerli bir başlangıç ve bitiş saati seç.";
    }
    if (tarih === yerelTarih(new Date()) && saatDakika(bas) < suAnDakika()) {
        return "Geçmiş bir başlangıç saatine rezervasyon yapılamaz.";
    }
    return "";
}

function rezervasyonGirdisiGecerliMi() {
    const hata = girdininHatasi();
    if (hata) {
        mesajGoster("rezervasyon-mesaj", hata, "hata");
        return false;
    }
    return true;
}

// Başlangıçta örnek rezervasyon yoktur.
function ornekDoluKoltuklar(tarih, bas, bit) {
    return new Set();
}

// Tarih ve saati tarayıcının gerçek yerel zamanına dönüştür.
function rezervasyonZamani(rezervasyon, alan) {
    return new Date(rezervasyon.tarih + "T" + rezervasyon[alan] + ":00").getTime();
}

function rezervasyonSuresiDolduMu(rezervasyon, simdi) {
    return rezervasyonZamani(rezervasyon, "bitis") <= simdi;
}

function geriSayimYaz(milisaniye) {
    const saniye = Math.max(0, Math.ceil(milisaniye / 1000));
    const saat = Math.floor(saniye / 3600);
    const dakika = Math.floor((saniye % 3600) / 60);
    const kalanSaniye = saniye % 60;
    const gun = Math.floor(saat / 24);
    const saatKismi = gun ? saat % 24 : saat;
    const zaman = String(saatKismi).padStart(2, "0") + ":" +
        String(dakika).padStart(2, "0") + ":" +
        String(kalanSaniye).padStart(2, "0");
    return (gun ? cevir("{sayi} gün", {sayi: gun}) + " " : "") + zaman;
}

function sayaciGuncelle(sayac, rezervasyon, simdi) {
    const bas = rezervasyonZamani(rezervasyon, "baslangic");
    const bit = rezervasyonZamani(rezervasyon, "bitis");
    const devamEdiyor = bas <= simdi && simdi < bit;
    sayac.classList.toggle("devam-ediyor", devamEdiyor);
    sayac.textContent = simdi < bas
        ? cevir("Başlamasına {zaman}", {zaman: geriSayimYaz(bas - simdi)})
        : simdi < bit
            ? cevir("Kalan süre: {zaman}", {zaman: geriSayimYaz(bit - simdi)})
            : cevir("Süre doldu");
}

function koltukDoluMu(kod, tarih, bas, bit, ornekDolular = ornekDoluKoltuklar(tarih, bas, bit)) {
    if (ornekDolular.has(kod)) {
        return true;
    }
    return rezervasyonlar.some(function (rezervasyon) {
        return !rezervasyonSuresiDolduMu(rezervasyon, Date.now()) &&
            rezervasyon.koltuk === kod &&
            rezervasyon.tarih === tarih &&
            aralikCakisiyor(bas, bit, rezervasyon.baslangic, rezervasyon.bitis);
    });
}

function koltukMusaitSaatler(kod, tarih) {
    const araliklar = [];
    let ilk = null;
    for (let dakika = 9 * 60; dakika < 21 * 60; dakika += 30) {
        const dolu = koltukDoluMu(kod, tarih, dakikaSaat(dakika), dakikaSaat(dakika + 30));
        if (!dolu && ilk === null) {
            ilk = dakika;
        }
        if (dolu && ilk !== null) {
            araliklar.push(dakikaSaat(ilk) + "–" + dakikaSaat(dakika));
            ilk = null;
        }
    }
    if (ilk !== null) {
        araliklar.push(dakikaSaat(ilk) + "–21:00");
    }
    return araliklar.length ? araliklar.join(", ") : cevir("Müsait zaman aralığı yok.");
}

function katAdi(kat) {
    return cevir(kat === "2" ? "2. Kat" : "1. Kat");
}

function koltuklariGuncelle() {
    const tarih = tarihAlani.value;
    const bas = baslangicAlani.value;
    const bit = bitisAlani.value;
    const tarihUygun = !girdininHatasi();
    const ornekDolular = ornekDoluKoltuklar(tarih, bas, bit);
    const durumlar = {
        "1": {bos: 0, dolu: 0, secili: 0},
        "2": {bos: 0, dolu: 0, secili: 0}
    };

    koltuklar.forEach(function (koltuk) {
        const kod = koltuk.dataset.koltuk;
        const kat = koltuk.dataset.kat;
        const sayaç = durumlar[kat];
        const dolu = koltukDoluMu(kod, tarih, bas, bit, ornekDolular);
        const secili = !dolu && seciliKoltuk === kod && tarihUygun;

        koltuk.classList.toggle("dolu", dolu);
        koltuk.classList.toggle("secili", secili);
        koltuk.disabled = dolu;
        koltuk.setAttribute("aria-pressed", String(secili));

        let durum = tarihUygun ? "boş" : "rezervasyona kapalı";
        if (dolu) {
            durum = "dolu";
            sayaç.dolu++;
        } else if (secili) {
            durum = "seçili";
            sayaç.secili++;
        } else {
            sayaç.bos++;
        }
        koltuk.setAttribute("aria-label", katAdi(kat) + " · " + cevir("{kod} {alan} koltuk, {durum}", {
            kod: kod, alan: cevir(koltuk.dataset.alan), durum: cevir(durum)
        }));
        koltuk.title = katAdi(kat) + " · " + kod + " – " + cevir(durum);
    });

    const sayilar = durumlar[aktifKat];
    bul("bos-sayisi").textContent = sayilar.bos;
    bul("dolu-sayisi").textContent = sayilar.dolu;
    bul("secili-sayisi").textContent = sayilar.secili;
    ["1", "2"].forEach(function (kat) {
        bul("kat-" + kat + "-ozet").textContent = cevir("{sayi}/{toplam} boş", {
            sayi: durumlar[kat].bos + durumlar[kat].secili,
            toplam: katKoltuklari[kat].length
        });
    });

    bul("ozet-kat").textContent = katAdi(aktifKat);
    bul("ozet-tarih").textContent = tarihYaz(tarih);
    bul("ozet-saat").textContent = bas + " – " + bit;
    bul("ozet-sure").textContent = sureYaz(saatDakika(bit) - saatDakika(bas));

    const seciliDugme = koltuklar.find(function (koltuk) {
        return koltuk.dataset.koltuk === seciliKoltuk;
    });

    bul("secili-koltuk-numara").textContent = seciliKoltuk || "—";
    bul("secili-koltuk-alan").textContent = seciliDugme
        ? cevir("{alan} çalışma koltuğu", {alan: cevir(seciliDugme.dataset.alan)})
        : cevir("Krokiden bir koltuk seç");
    bul("secimi-temizle").disabled = seciliKoltuk === null;
    bul("koltuk-saat-notu").textContent = seciliKoltuk && tarihUygun
        ? cevir("Gün içindeki boş saatler: {aralik}", {aralik: koltukMusaitSaatler(seciliKoltuk, tarih)})
        : cevir("30 dakikalık adımlarla istediğin süreyi seçebilirsin.");
    koltukPenceresiniGuncelle();
    grafikGuncelle();
}

function katGoster(kat) {
    if (!katKoltuklari[kat]) {
        return;
    }
    aktifKat = kat;
    seciliKoltuk = null;
    document.querySelectorAll("[data-kat-panel]").forEach(function (panel) {
        panel.hidden = panel.dataset.katPanel !== kat;
    });
    document.querySelectorAll("[data-kat-goster]").forEach(function (dugme) {
        const secildi = dugme.dataset.katGoster === kat;
        dugme.classList.toggle("etkin", secildi);
        dugme.setAttribute("aria-pressed", String(secildi));
    });
    mesajGoster("rezervasyon-mesaj", "", "");
    koltuklariGuncelle();
}

document.querySelectorAll("[data-kat-goster]").forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        katGoster(dugme.dataset.katGoster);
    });
});

function koltukPenceresiniGuncelle() {
    if (!seciliKoltuk) {
        if (koltukPencere.open) {
            koltukPencere.close();
        }
        return;
    }
    const koltuk = koltuklar.find(function (og) { return og.dataset.koltuk === seciliKoltuk; });
    if (!koltuk) {
        return;
    }
    pencereTarih.min = tarihAlani.min;
    pencereTarih.value = tarihAlani.value;
    pencereBaslangic.value = baslangicAlani.value;
    pencereBitis.value = bitisAlani.value;
    Array.from(pencereBaslangic.options).forEach(function (secenek, sira) {
        secenek.disabled = baslangicAlani.options[sira].disabled;
    });
    Array.from(pencereBitis.options).forEach(function (secenek, sira) {
        secenek.disabled = bitisAlani.options[sira].disabled;
    });

    const hata = girdininHatasi();
    const dolu = !hata && koltukDoluMu(seciliKoltuk, tarihAlani.value, baslangicAlani.value, bitisAlani.value);
    const musait = !hata && !dolu;
    bul("pencere-koltuk-numara").textContent = seciliKoltuk;
    bul("pencere-kat").textContent = katAdi(koltuk.dataset.kat);
    bul("pencere-koltuk-alan").textContent = cevir("{alan} çalışma koltuğu", {
        alan: cevir(koltuk.dataset.alan)
    }) + (koltuk.dataset.masa ? " · " + cevir("Ortak masa {sayi}", {sayi: koltuk.dataset.masa}) : "");
    bul("pencere-musaitlik").textContent = cevir(hata ? "Geçerli bir tarih ve saat seç." : dolu ? "Bu saatlerde dolu" : "Seçilen saatlerde müsait");
    bul("pencere-musaitlik").classList.toggle("musait", musait);
    bul("pencere-musaitlik").classList.toggle("uygun-degil", !musait);
    bul("pencere-sure").textContent = sureYaz(saatDakika(bitisAlani.value) - saatDakika(baslangicAlani.value));
    bul("pencere-saat-notu").textContent = !hata
        ? cevir("Gün içindeki boş saatler: {aralik}", {aralik: koltukMusaitSaatler(seciliKoltuk, tarihAlani.value)})
        : cevir(hata);
    bul("pencere-rezervasyon-onay").disabled = !musait;
    bul("pencere-rezervasyon-onay").textContent = cevir(girisYapan
        ? "Rezervasyonu onayla" : "Giriş yap ve devam et");
}

function koltukPenceresiAc() {
    if (!seciliKoltuk) {
        return;
    }
    mesajGoster("pencere-rezervasyon-mesaj", "", "");
    koltukPenceresiniGuncelle();
    if (!koltukPencere.open) {
        koltukPencere.showModal();
    }
}

function pencereSaatleriDegisti() {
    const koltuk = seciliKoltuk;
    tarihAlani.value = pencereTarih.value;
    baslangicAlani.value = pencereBaslangic.value;
    bitisAlani.value = pencereBitis.value;
    mesajGoster("pencere-rezervasyon-mesaj", "", "");
    mesajGoster("rezervasyon-mesaj", "", "");
    saatSecenekleriGuncelle();
    seciliKoltuk = koltuk;
    koltuklariGuncelle();
}

pencereTarih.addEventListener("change", pencereSaatleriDegisti);
pencereBaslangic.addEventListener("change", pencereSaatleriDegisti);
pencereBitis.addEventListener("change", pencereSaatleriDegisti);

koltuklar.forEach(function (koltuk) {
    koltuk.addEventListener("click", function () {
        if (!rezervasyonGirdisiGecerliMi()) {
            return;
        }
        const kod = koltuk.dataset.koltuk;
        if (koltukDoluMu(kod, tarihAlani.value, baslangicAlani.value, bitisAlani.value)) {
            mesajGoster("rezervasyon-mesaj", "Bu koltuk seçilen süre içinde dolu.", "hata");
            return;
        }
        seciliKoltuk = kod;
        mesajGoster("rezervasyon-mesaj", "", "");
        koltuklariGuncelle();
        koltukPenceresiAc();
    });
});

function rezervasyonGirdisiDegisti() {
    seciliKoltuk = null;
    mesajGoster("rezervasyon-mesaj", "", "");
    saatSecenekleriGuncelle();
    rezervasyonGirdisiGecerliMi();
    koltuklariGuncelle();
}

tarihAlani.addEventListener("change", rezervasyonGirdisiDegisti);
baslangicAlani.addEventListener("change", rezervasyonGirdisiDegisti);
bitisAlani.addEventListener("change", rezervasyonGirdisiDegisti);

bul("secimi-temizle").addEventListener("click", function () {
    seciliKoltuk = null;
    mesajGoster("rezervasyon-mesaj", "", "");
    koltuklariGuncelle();
});

function yeniRezervasyonSatiri(rezervasyon) {
    const satir = document.createElement("article");
    satir.className = "rezervasyon-satir";

    const kod = document.createElement("div");
    kod.className = "rezervasyon-koltuk";
    kod.textContent = rezervasyon.koltuk;

    const bilgi = document.createElement("div");
    const baslik = document.createElement("h3");
    baslik.textContent = cevir("{alan} çalışma", {alan: cevir(rezervasyon.alan)});
    const numara = document.createElement("p");
    numara.textContent = rezervasyon.numara + " · " + katAdi(rezervasyon.kat);
    bilgi.append(baslik, numara);

    const zaman = document.createElement("div");
    const tarih = document.createElement("h3");
    tarih.textContent = tarihYaz(rezervasyon.tarih);
    const saat = document.createElement("p");
    saat.textContent = (aktifDil === "ar" ? "\u2066" + rezervasyon.baslangic + " – " + rezervasyon.bitis + "\u2069" : rezervasyon.baslangic + " – " + rezervasyon.bitis) + " · " +
        sureYaz(saatDakika(rezervasyon.bitis) - saatDakika(rezervasyon.baslangic));
    const sayac = document.createElement("span");
    sayac.className = "rezervasyon-sayac";
    sayac.dataset.rezervasyonNo = rezervasyon.numara;
    sayac.setAttribute("aria-live", "off");
    sayaciGuncelle(sayac, rezervasyon, Date.now());
    zaman.append(tarih, saat, sayac);

    const iptalDugme = document.createElement("button");
    iptalDugme.type = "button";
    iptalDugme.className = "dugme rezervasyon-iptal";
    iptalDugme.textContent = cevir("İptal et");
    iptalDugme.setAttribute("aria-label", cevir("{kod} rezervasyonunu iptal et", {kod: rezervasyon.koltuk}));
    iptalDugme.addEventListener("click", function () {
        rezervasyonIptalEt(rezervasyon.numara);
    });

    satir.append(kod, bilgi, zaman, iptalDugme);
    return satir;
}

function rezervasyonListesiniGuncelle() {
    const liste = bul("rezervasyon-listesi");
    const benimRezervasyonlarim = girisYapan
        ? rezervasyonlar.filter(function (rezervasyon) {
            return rezervasyon.uye === girisYapan.eposta &&
                !rezervasyonSuresiDolduMu(rezervasyon, Date.now());
        })
        : [];
    liste.replaceChildren();
    benimRezervasyonlarim.forEach(function (rezervasyon) {
        liste.append(yeniRezervasyonSatiri(rezervasyon));
    });

    bul("rezervasyon-bos").hidden = benimRezervasyonlarim.length !== 0;
    bul("rezervasyon-sayisi").textContent = cevir("{sayi} aktif rezervasyon", {sayi: benimRezervasyonlarim.length});
    bul("rezervasyon-bos-baslik").textContent = cevir(girisYapan
        ? "Henüz rezervasyonun yok."
        : "Rezervasyonlarını görmek için giriş yap.");
    bul("rezervasyon-bos-metin").textContent = cevir(girisYapan
        ? "Sana uygun bir koltuk seçerek çalışma planını oluşturabilirsin."
        : "Rezervasyonlar ve iptal işlemleri kendi hesabın üzerinden yapılır.");
    bul("hesap-giris").hidden = Boolean(girisYapan);
    bul("hesap-rezervasyon").hidden = !girisYapan;
    bul("rezervasyon-uyelik").hidden = Boolean(girisYapan);
    bul("hesap-kullanici").textContent = girisYapan
        ? cevir("Hoş geldin, {ad}.", {ad: girisYapan.ad})
        : cevir("Rezervasyon ve ödünç işlemlerin için giriş yap.");
}

// Her saniye gerçek saatle karşılaştır, gecikmiş bir zamanlayıcı olsa
// bile geçen süreyi doğru hesapla. Arka planda kalan sekme tekrar açıldığında
// da aynı kontrol yapılır.
let sonSaatAnahtari = "";
let sonTakvimGunu = yerelTarih(new Date());

function rezervasyonZamaniGuncelle() {
    const simdi = Date.now();
    const bitenler = [];

    for (let i = rezervasyonlar.length - 1; i >= 0; i--) {
        if (rezervasyonSuresiDolduMu(rezervasyonlar[i], simdi)) {
            bitenler.push(rezervasyonlar[i]);
            rezervasyonlar.splice(i, 1);
        }
    }

    const bugun = yerelTarih(new Date());
    const saatAnahtari = bugun + "-" + Math.ceil(suAnDakika() / 30);
    let krokiGuncellenecek = bitenler.length > 0;

    if (saatAnahtari !== sonSaatAnahtari) {
        const eskiTarih = tarihAlani.value;
        const eskiBas = baslangicAlani.value;
        const eskiBit = bitisAlani.value;
        tarihAlani.min = bugun;

        // Gece yarısı veya kapanış saati geçildiğinde ilk uygun güne ilerle.
        if ((bugun !== sonTakvimGunu && eskiTarih < bugun) ||
            (eskiTarih === bugun && suAnDakika() > 20 * 60 + 30)) {
            ilkRezervasyonTarihi();
        }
        saatSecenekleriGuncelle();

        if (eskiTarih !== tarihAlani.value ||
            eskiBas !== baslangicAlani.value ||
            eskiBit !== bitisAlani.value) {
            seciliKoltuk = null;
            mesajGoster("rezervasyon-mesaj", "", "");
        }
        sonSaatAnahtari = saatAnahtari;
        sonTakvimGunu = bugun;
        krokiGuncellenecek = true;
    }

    if (bitenler.length > 0) {
        rezervasyonListesiniGuncelle();
        const benimBitenlerim = girisYapan
            ? bitenler.filter(function (rezervasyon) {
                return rezervasyon.uye === girisYapan.eposta;
            })
            : [];
        if (benimBitenlerim.length > 0) {
            const anahtar = benimBitenlerim.length === 1
                ? "{kod} koltuğundaki rezervasyon süren doldu."
                : "{sayi} rezervasyonunun süresi doldu.";
            const bilgiler = {kod: benimBitenlerim[0].koltuk, sayi: benimBitenlerim.length};
            mesajGoster("rezervasyon-mesaj", anahtar, "basarili", bilgiler);
            bildirimGoster(anahtar, bilgiler);
        }
    }

    if (krokiGuncellenecek) {
        koltuklariGuncelle();
    }

    document.querySelectorAll(".rezervasyon-sayac").forEach(function (sayac) {
        const rezervasyon = rezervasyonlar.find(function (kayit) {
            return kayit.numara === sayac.dataset.rezervasyonNo;
        });
        if (rezervasyon) {
            sayaciGuncelle(sayac, rezervasyon, simdi);
        }
    });
}

async function rezervasyonIptalEt(numara) {
    if (!girisYapan) {
        uyelikAc("giris");
        return;
    }
    const sira = rezervasyonlar.findIndex(function (rezervasyon) {
        return rezervasyon.numara === numara && rezervasyon.uye === girisYapan.eposta;
    });
    if (sira === -1) {
        return;
    }

    if(!await sunucuIslemi("iptal",{numara:numara},"rezervasyon-mesaj"))return;
    rezervasyonListesiniGuncelle();
    koltuklariGuncelle();
    mesajGoster("rezervasyon-mesaj", "Rezervasyon iptal edildi. Koltuk yeniden boş.", "basarili");
    bildirimGoster("Rezervasyon başarıyla iptal edildi.");
}

async function rezervasyonOlustur(pencereden) {
    const hata = girdininHatasi();
    function hataGoster(anahtar) {
        mesajGoster("rezervasyon-mesaj", anahtar, "hata");
        if (pencereden) {
            mesajGoster("pencere-rezervasyon-mesaj", anahtar, "hata");
        }
    }
    if (hata) {
        hataGoster(hata);
        return;
    }
    if (!seciliKoltuk) {
        hataGoster("Önce krokiden boş bir koltuk seç.");
        return;
    }
    if (!girisYapan) {
        hataGoster("Rezervasyon oluşturmak için giriş yap.");
        bekleyenKoltuk = true;
        if (koltukPencere.open) {
            koltukPencere.close();
        }
        uyelikAc("giris");
        mesajGoster("giris-mesaj", "Yer ayırtmak için giriş yapmalısın.", "hata");
        return;
    }
    const tarih = tarihAlani.value;
    const bas = baslangicAlani.value;
    const bit = bitisAlani.value;
    if (koltukDoluMu(seciliKoltuk, tarih, bas, bit)) {
        hataGoster("Seçtiğin koltuk bu süre içinde dolu.");
        koltuklariGuncelle();
        return;
    }

    const benimCakismam = rezervasyonlar.some(function (rezervasyon) {
        return !rezervasyonSuresiDolduMu(rezervasyon, Date.now()) &&
            rezervasyon.uye === girisYapan.eposta &&
            rezervasyon.tarih === tarih &&
            aralikCakisiyor(bas, bit, rezervasyon.baslangic, rezervasyon.bitis);
    });
    if (benimCakismam) {
        hataGoster("Bu saatlerde zaten bir çalışma rezervasyonun var.");
        return;
    }
    const koltuk = koltuklar.find(function (dugme) {
        return dugme.dataset.koltuk === seciliKoltuk;
    });
    const yeniRezervasyon = {
        numara: "KA-" + String(siradakiRezervasyon++).padStart(4, "0"),
        uye: girisYapan.eposta,
        koltuk: seciliKoltuk,
        alan: koltuk.dataset.alan,
        kat: koltuk.dataset.kat,
        tarih: tarih,
        baslangic: bas,
        bitis: bit
    };
    if(!await sunucuIslemi("rezervasyon",yeniRezervasyon,pencereden?"pencere-rezervasyon-mesaj":"rezervasyon-mesaj"))return;
    bekleyenKoltuk = false;
    if (koltukPencere.open) {
        koltukPencere.close();
    }
    seciliKoltuk = null;
    koltuklariGuncelle();
    rezervasyonListesiniGuncelle();
    mesajGoster("rezervasyon-mesaj", "{kod} koltuğu başarıyla ayırtıldı.", "basarili", {kod: yeniRezervasyon.koltuk});
    bildirimGoster("Rezervasyon oluşturuldu. Hesabım bölümünden inceleyebilirsin.");
}

bul("rezervasyon-olustur").addEventListener("click", function () {
    rezervasyonOlustur(false);
});
bul("pencere-rezervasyon-onay").addEventListener("click", function () {
    rezervasyonOlustur(true);
});

ilkRezervasyonTarihi();
saatSecenekleriGuncelle();
koltuklariGuncelle();
rezervasyonListesiniGuncelle();
rezervasyonZamaniGuncelle();
setInterval(rezervasyonZamaniGuncelle, 1000);
window.addEventListener("focus", rezervasyonZamaniGuncelle);
document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
        rezervasyonZamaniGuncelle();
    }
});

// ---------- Kayıt ve giriş (örnek, sunucusuz) ----------

const uyePencere = bul("uye-pencere");
const girisFormu = bul("giris-formu");
const kayitFormu = bul("kayit-formu");

function uyelikSekmesi(secim) {
    const kayitAcik = secim === "kayit";
    girisFormu.hidden = kayitAcik;
    kayitFormu.hidden = !kayitAcik;
    bul("giris-sekme").classList.toggle("aktif", !kayitAcik);
    bul("kayit-sekme").classList.toggle("aktif", kayitAcik);
    bul("giris-sekme").setAttribute("aria-pressed", String(!kayitAcik));
    bul("kayit-sekme").setAttribute("aria-pressed", String(kayitAcik));
    bul("uye-baslik").textContent = cevir(kayitAcik ? "Aramıza katıl." : "Hoş geldin.");
    mesajGoster("giris-mesaj", "", "");
    mesajGoster("kayit-mesaj", "", "");
    hatalariTemizle(girisFormu);
    hatalariTemizle(kayitFormu);
}

function uyelikAc(secim) {
    uyelikSekmesi(secim);
    if (!uyePencere.open) {
        uyePencere.showModal();
    }
}

function uyelikMenuGuncelle() {
    rezervasyonListesiniGuncelle();
    koltukPenceresiniGuncelle();
    oduncListesiniGuncelle();
    kitapDetayiGuncelle();
    if (girisYapan) {
        bul("ust-giris").textContent = girisYapan.ad.split(" ")[0];
        bul("ust-giris").title = cevir("Giriş yapıldı");
        bul("ust-kayit").textContent = cevir("Çıkış yap");
    } else {
        bul("ust-giris").textContent = cevir("Giriş yap");
        bul("ust-giris").title = cevir("Giriş yap");
        bul("ust-kayit").textContent = cevir("Kayıt ol");
    }
}

bul("ust-giris").addEventListener("click", function () {
    if (girisYapan) {
        bildirimGoster("Merhaba, {ad}.", {ad: girisYapan.ad});
    } else {
        uyelikAc("giris");
    }
});

bul("ust-kayit").addEventListener("click", async function () {
    if (girisYapan) {
        if(!await sunucuIslemi("cikis",{}))return;
        kitapKartlari.forEach(k=>{k.querySelector(".favori-dugme").setAttribute("aria-pressed","false");k.querySelector(".favori-dugme").textContent="♡";});katalogGuncelle();
        uyelikMenuGuncelle();
        bildirimGoster("Hesabından çıkış yaptın.");
    } else {
        uyelikAc("kayit");
    }
});

bul("hesap-giris").addEventListener("click", function () {
    uyelikAc("giris");
});

uyePencere.addEventListener("close", function () {
    if (!girisYapan) {
        bekleyenKitap = null;
        bekleyenKoltuk = false;
    }
});

bul("giris-sekme").addEventListener("click", function () {
    uyelikSekmesi("giris");
});

bul("kayit-sekme").addEventListener("click", function () {
    uyelikSekmesi("kayit");
});

// Pencere dışına veya kapatma düğmesine basınca kapanır.
document.querySelectorAll("[data-kapat]").forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        bul(dugme.dataset.kapat).close();
    });
});

document.querySelectorAll("dialog").forEach(function (pencere) {
    pencere.addEventListener("click", function (olay) {
        if (olay.target === pencere) {
            pencere.close();
        }
    });
});

kayitFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    hatalariTemizle(kayitFormu);

    const adAlani = bul("kayit-ad");
    const epostaAlani = bul("kayit-eposta");
    const sifreAlani = bul("kayit-sifre");
    const tekrarAlani = bul("kayit-tekrar");
    const ad = adAlani.value.trim();
    const eposta = epostaAlani.value.trim().toLowerCase();
    const sifre = sifreAlani.value;

    if (ad.length < 3) {
        alanHatasi(adAlani);
        mesajGoster("kayit-mesaj", "Adını ve soyadını gir.", "hata");
        return;
    }

    if (!epostaGecerliMi(eposta)) {
        alanHatasi(epostaAlani);
        mesajGoster("kayit-mesaj", "Geçerli bir e-posta adresi gir.", "hata");
        return;
    }

    if (sifre.length < 6) {
        alanHatasi(sifreAlani);
        mesajGoster("kayit-mesaj", "Şifren en az 6 karakter olmalı.", "hata");
        return;
    }

    if (sifre !== tekrarAlani.value) {
        alanHatasi(tekrarAlani);
        mesajGoster("kayit-mesaj", "Şifreler birbiriyle eşleşmiyor.", "hata");
        return;
    }

    if(!await sunucuIslemi("kayit",{ad:ad,eposta:eposta,sifre:sifre},"kayit-mesaj"))return;
    kayitFormu.reset();
    uyelikSekmesi("giris");
    bul("giris-eposta").value = eposta;
    bul("giris-sifre").value = "";
    mesajGoster("giris-mesaj", "Kayıt başarılı! Şimdi giriş yapabilirsin.", "basarili");
});

girisFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    hatalariTemizle(girisFormu);

    const epostaAlani = bul("giris-eposta");
    const sifreAlani = bul("giris-sifre");
    const eposta = epostaAlani.value.trim().toLowerCase();
    const sifre = sifreAlani.value;

    if (!epostaGecerliMi(eposta)) {
        alanHatasi(epostaAlani);
        mesajGoster("giris-mesaj", "Geçerli bir e-posta adresi gir.", "hata");
        return;
    }

    if (!sifre) {
        alanHatasi(sifreAlani);
        mesajGoster("giris-mesaj", "Şifreni gir.", "hata");
        return;
    }

    if(!await sunucuIslemi("giris",{eposta:eposta,sifre:sifre},"giris-mesaj"))return;
    const uye=girisYapan;
    girisFormu.reset();
    uyePencere.close();
    const donus=new URLSearchParams(location.search).get("kitap");
    if(/^\d{3}$/.test(donus||"")&&kitapKartlari.some(k=>k.dataset.kitap===donus)){location.href=kitapSayfaAdresi(donus);return;}
    uyelikMenuGuncelle();
    bildirimGoster("Giriş başarılı. Hoş geldin, {ad}!", {ad: uye.ad});
    if (bekleyenKitap) {
        const kart = bekleyenKitap;
        bekleyenKitap = null;
        kitapDetayiAc(kart);
    } else if (bekleyenKoltuk && seciliKoltuk) {
        bekleyenKoltuk = false;
        koltukPenceresiAc();
        mesajGoster("pencere-rezervasyon-mesaj", "Giriş başarılı, artık rezervasyonunu oluşturabilirsin.", "basarili");
    } else if (seciliKoltuk) {
        mesajGoster("rezervasyon-mesaj", "Giriş başarılı, artık rezervasyonunu oluşturabilirsin.", "basarili");
    }
});

// ---------- İletişim formu ----------

const iletisimFormu = bul("iletisim-formu");

iletisimFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    hatalariTemizle(iletisimFormu);

    const ad = bul("iletisim-ad");
    const eposta = bul("iletisim-eposta");
    const konu = bul("iletisim-konu");
    const metin = bul("iletisim-metin");

    if (ad.value.trim().length < 3) {
        alanHatasi(ad);
        mesajGoster("iletisim-mesaj", "Adını ve soyadını gir.", "hata");
        return;
    }

    if (!epostaGecerliMi(eposta.value.trim())) {
        alanHatasi(eposta);
        mesajGoster("iletisim-mesaj", "Geçerli bir e-posta adresi gir.", "hata");
        return;
    }

    if (!konu.value) {
        alanHatasi(konu);
        mesajGoster("iletisim-mesaj", "Bir mesaj konusu seç.", "hata");
        return;
    }

    if (metin.value.trim().length < 10) {
        alanHatasi(metin);
        mesajGoster("iletisim-mesaj", "Mesajın en az 10 karakter olmalı.", "hata");
        return;
    }

    if(!await sunucuIslemi("iletisim",{ad:ad.value,eposta:eposta.value,konu:konu.value,metin:metin.value},"iletisim-mesaj"))return;
    iletisimFormu.reset();
    mesajGoster("iletisim-mesaj", "Mesaj veritabanına kaydedildi.", "basarili");
    bildirimGoster("Mesaj veritabanına kaydedildi.");
});

// ---------- Dil değiştirme ----------
const anaBaslikSatirlari = {
    tr: ["Okumaya,", "öğrenmeye", "ve üretmeye", "alan aç."],
    en: ["Make room", "for reading,", "learning and", "creating."],
    de: ["Raum schaffen", "zum Lesen,", "Lernen und", "Gestalten."],
    fr: ["Place à", "la lecture,", "l’apprentissage", "et la création."],
    es: ["Abre espacio", "para leer,", "aprender", "y crear."],
    ar: ["افسح مجالًا", "للقراءة", "والتعلم", "والإبداع."]
};

function anaBasligiCevir() {
    const baslik = bul("ana-baslik");
    const satirlar = anaBaslikSatirlari[aktifDil];
    baslik.replaceChildren();
    satirlar.forEach(function (satir, sira) {
        if (sira > 0) {
            baslik.append(document.createElement("br"));
        }
        if (aktifDil === "tr" && sira === 2) {
            baslik.append(document.createTextNode("ve "));
            const vurgu = document.createElement("em");
            vurgu.textContent = "üretmeye";
            baslik.append(vurgu);
        } else if ((aktifDil !== "tr" && sira === satirlar.length - 1)) {
            const vurgu = document.createElement("em");
            vurgu.textContent = satir;
            baslik.append(vurgu);
        } else {
            baslik.append(document.createTextNode(satir));
        }
    });
}

function dilGuncelle(yeniDil) {
    if (!dilKodlari.includes(yeniDil)) {
        return;
    }
    aktifDil = yeniDil;
    document.documentElement.lang = yeniDil;
    document.documentElement.dir = yeniDil === "ar" ? "rtl" : "ltr";
    document.title = cevir("Kütüphane Atölyesi | Okumaya ve üretmeye alan aç");

    sabitMetinler.forEach(function (kayit) {
        kayit.dugum.nodeValue = kayit.once + cevir(kayit.yazi) + kayit.sonra;
    });
    sabitOzellikler.forEach(function (kayit) {
        kayit.oge.setAttribute(kayit.ozellik, cevir(kayit.yazi));
    });
    anaBasligiCevir();

    document.querySelectorAll("[data-ceviri-anahtari]").forEach(function (mesaj) {
        mesaj.textContent = cevir(mesaj.dataset.ceviriAnahtari,
            JSON.parse(mesaj.dataset.ceviriBilgileri || "{}"));
    });

    temaGuncelle(document.body.classList.contains("karanlik"));
    menuDugme.setAttribute("aria-label", cevir(siteMenu.classList.contains("acik") ? "Menüyü kapat" : "Menüyü aç"));
    favoriFiltre.textContent = cevir(sadeceFavoriler ? "♥ Favorilerim" : "♡ Favorilerim");
    bul("uye-baslik").textContent = cevir(kayitFormu.hidden ? "Hoş geldin." : "Aramıza katıl.");
    katalogGuncelle();
    koltuklariGuncelle();
    uyelikMenuGuncelle();
    rezervasyonZamaniGuncelle();
    ekranlariGuncelle();
}
bul("dil-secimi").addEventListener("change", function () {
    dilGuncelle(this.value);
});

// ---------- Veritabanı: değerlendirmeler, grafikler ve kişisel panel ----------
function kitapPuani(kod){
    const liste=sunucuVerisi.yorumlar.filter(y=>y.kitap===kod);
    return liste.length?liste.reduce((t,y)=>t+y.puan,0)/liste.length:0;
}
function puanYaz(kod){
    const sayi=sunucuVerisi.yorumlar.filter(y=>y.kitap===kod).length;
    return sayi?"★ "+kitapPuani(kod).toFixed(1)+" / 5 · "+cevir("{sayi} yorum",{sayi:sayi}):cevir("Henüz puan yok");
}
function oge(tur,metin,sinif){
    const el=document.createElement(tur);if(metin!==undefined)el.textContent=metin;if(sinif)el.className=sinif;return el;
}
function veriDugmesi(metin,islem){
    const dugme=oge("button",cevir(metin),"dugme dugme-ikincil");dugme.type="button";dugme.addEventListener("click",islem);return dugme;
}
function yorumlariGuncelle(formuDoldur=false){
    if(!incelenenKitap)return;
    const kod=incelenenKitap.dataset.kitap;
    const liste=sunucuVerisi.yorumlar.filter(y=>y.kitap===kod);
    const benim=liste.find(y=>girisYapan&&y.uye===girisYapan.eposta);
    bul("yorum-ortalama").textContent=puanYaz(kod);
    bul("yorum-form").hidden=!girisYapan;bul("yorum-giris").hidden=!!girisYapan;
    bul("yorum-sil").hidden=!benim;
    if(formuDoldur){
        bul("yorum-form").reset();
        bul("yorum-metin").value=benim?benim.yorum:"";
        if(benim)bul("yorum-form").querySelector('[value="'+benim.puan+'"]').checked=true;
        mesajGoster("yorum-mesaj","","");
    }
    const alan=bul("yorum-listesi");alan.replaceChildren();
    if(!liste.length)alan.append(oge("p",cevir("Henüz yorum yok.")));
    for(const y of liste){
        const kart=oge("article",undefined,"veri-satir");
        kart.append(oge("strong",y.ad+" · "+"★".repeat(y.puan)),oge("p",y.yorum),oge("small",tarihYaz(y.tarih.slice(0,10))));alan.append(kart);
    }
}
bul("puan-sirala").addEventListener("change",filtreyiYenile);
bul("yorum-form").addEventListener("submit",async function(e){
    e.preventDefault();if(!girisYapan||!incelenenKitap)return;
    const puan=Number(this.querySelector("input:checked")?.value||0);
    if(!puan||bul("yorum-metin").value.trim().length<3){mesajGoster("yorum-mesaj","1–5 yıldız ve 3–500 karakterlik yorum gir.","hata");return;}
    if(await sunucuIslemi("yorum",{kitap:incelenenKitap.dataset.kitap,puan:puan,yorum:bul("yorum-metin").value},"yorum-mesaj")){
        yorumlariGuncelle(true);mesajGoster("yorum-mesaj","Kaydedildi.","basarili");
    }
});
bul("yorum-sil").addEventListener("click",async()=>{if(incelenenKitap&&await sunucuIslemi("yorum-sil",{kitap:incelenenKitap.dataset.kitap},"yorum-mesaj"))yorumlariGuncelle(true);});
function istatistikKarti(baslik,deger,alt){
    const k=oge("article",undefined,"veri-karti");k.append(oge("span",baslik),oge("strong",String(deger),"istatistik-deger"));if(alt)k.append(oge("small",alt));return k;
}
function grafikGuncelle(){
    const tarih=tarihAlani.value,bas=baslangicAlani.value,bit=bitisAlani.value;
    const kartlar=bul("doluluk-kartlari"),grafik=bul("saatlik-grafik");kartlar.replaceChildren();grafik.replaceChildren();
    bul("grafik-tarih").textContent=tarihYaz(tarih)+" · "+bas+"–"+bit;
    const anlik=bul("anlik-doluluk"),simdi=new Date(),bugun=yerelTarih(simdi),dakika=simdi.getHours()*60+simdi.getMinutes();
    anlik.replaceChildren(oge("strong",cevir("Anlık doluluk")));
    if(pazarMi(bugun)||dakika<540||dakika>=1260){anlik.append(oge("p",cevir("Kütüphane kapalı.")));}
    else{
        const b=dakikaSaat(Math.floor(dakika/30)*30),e=dakikaSaat(Math.floor(dakika/30)*30+30),ornek=ornekDoluKoltuklar(bugun,b,e);
        const aktif=koltuklar.filter(k=>koltukDoluMu(k.dataset.koltuk,bugun,b,e,ornek)).length;
        anlik.append(oge("p",b+"–"+e+" · "+cevir("{sayi}/{toplam} dolu",{sayi:aktif,toplam:koltuklar.length})+" · "+Math.round(aktif/koltuklar.length*100)+"%"));
        const c=oge("progress");c.max=koltuklar.length;c.value=aktif;c.setAttribute("aria-label",cevir("Anlık doluluk"));anlik.append(c);
    }
    if(girdininHatasi()){kartlar.append(oge("p",cevir("Geçerli tarih ve saat seç.")));return;}
    const gruplar=[[cevir("Toplam"),koltuklar],[katAdi("1"),katKoltuklari["1"]],[katAdi("2"),katKoltuklari["2"]],[cevir("Bireysel"),koltuklar.filter(k=>k.dataset.alan==="Bireysel")],[cevir("Ortak"),koltuklar.filter(k=>k.dataset.alan==="Ortak")]];
    const dolular=ornekDoluKoltuklar(tarih,bas,bit);
    for(const [ad,liste] of gruplar){
        const dolu=liste.filter(k=>koltukDoluMu(k.dataset.koltuk,tarih,bas,bit,dolular)).length;
        const oran=Math.round(dolu/liste.length*100);
        const kart=istatistikKarti(ad,oran+"%",cevir("{sayi}/{toplam} dolu",{sayi:dolu,toplam:liste.length}));
        kart.dataset.dolu=dolu;const cubuk=oge("progress");cubuk.max=liste.length;cubuk.value=dolu;cubuk.setAttribute("aria-label",ad+" "+oran+"%");kart.append(cubuk);kartlar.append(kart);
    }
    for(let saat=9;saat<21;saat++){
        const b=dakikaSaat(saat*60),e=dakikaSaat((saat+1)*60);
        const ornek=ornekDoluKoltuklar(tarih,b,e);
        const adet=koltuklar.filter(k=>koltukDoluMu(k.dataset.koltuk,tarih,b,e,ornek)).length;
        const satir=oge("div",undefined,"grafik-satir");const c=oge("progress");c.max=koltuklar.length;c.value=adet;c.setAttribute("aria-label",b+" "+adet+"/"+koltuklar.length);
        satir.append(oge("span",b),c,oge("strong",Math.round(adet/koltuklar.length*100)+"%"));grafik.append(satir);
    }
}
function okumaGuncelle(){
    bul("gecmis-giris").hidden=!!girisYapan;bul("gecmis-icerik").hidden=false;bul("okuma-sure-formu").hidden=!girisYapan;bul("okuma-hedef-alani").hidden=!girisYapan;if(!girisYapan){bul("okuma-kartlari").replaceChildren(istatistikKarti("Okunan kitap",0),istatistikKarti("Toplam okuma süresi","0 dk"),istatistikKarti("Toplam çalışma süresi","0 dk"),istatistikKarti("Aktif rezervasyon",0),istatistikKarti("Ödünç alınan kitap",0),istatistikKarti("İade edilen kitap",0),istatistikKarti("Tamamlanan rezervasyon",0),istatistikKarti("Bu hafta",0),istatistikKarti("Bu ay",0));for(const id of ["okuma-listesi","kisisel-okuma-listesi"]){const alan=bul(id);alan.replaceChildren();const bag=oge("a",cevir("Önce giriş yap."));bag.href="#giris-yap";alan.append(bag);}return;}
    const g=sunucuVerisi.gecmis, durumlar=sunucuVerisi.okumaDurumlari||[];
    const okumaMap=new Map(g.filter(x=>x.okundu).map(x=>[x.kitap,x]));
    durumlar.forEach(d=>{if(d.durum==="okundu")okumaMap.set(d.kitap,{...d,iadeEdildi:d.tarih});else okumaMap.delete(d.kitap);});
    const okunan=Array.from(okumaMap.values()),yil=yerelTarih(new Date()).slice(0,4),ay=yerelTarih(new Date()).slice(0,7);
    const yillik=okunan.filter(x=>x.iadeEdildi?.startsWith(yil)).length,aylik=okunan.filter(x=>x.iadeEdildi?.startsWith(ay)).length;
    const sure=sunucuVerisi.tamamlanan.reduce((t,r)=>t+saatDakika(r.bitis)-saatDakika(r.baslangic),0);
    const kartlar=bul("okuma-kartlari");kartlar.replaceChildren(istatistikKarti(cevir("Okunan kitap"),okunan.length),istatistikKarti(cevir("Bu ay"),aylik),istatistikKarti(cevir("Bu yıl"),yillik),istatistikKarti("Toplam çalışma süresi (rezervasyon)",sureYaz(sure)),istatistikKarti(cevir("İade edilen kitap"),g.filter(x=>x.iadeEdildi).length));
    kartlar.append(istatistikKarti("Toplam okuma süresi",sureYaz(sunucuVerisi.okumaDakika||0)),istatistikKarti("Ödünç alınan kitap",g.length),istatistikKarti("Tamamlanan rezervasyon",sunucuVerisi.tamamlanan.length),istatistikKarti("Favori kitap",sunucuVerisi.favoriler.length),istatistikKarti("Okuma listesindeki kitap",durumlar.filter(d=>d.durum==="liste"||d.durum==="okuyor").length));
    const haftaBaslangici=new Date();haftaBaslangici.setDate(haftaBaslangici.getDate()-(haftaBaslangici.getDay()+6)%7);const hafta=yerelTarih(haftaBaslangici);kartlar.append(istatistikKarti("Bu hafta",okunan.filter(x=>x.iadeEdildi?.slice(0,10)>=hafta).length),istatistikKarti("Aktif rezervasyon",rezervasyonlar.filter(r=>r.uye===girisYapan.eposta).length));
    const turler={};okunan.forEach(x=>turler[x.tur]=(turler[x.tur]||0)+1);
    const favori=Object.keys(turler).sort((a,b)=>turler[b]-turler[a])[0];kartlar.append(istatistikKarti(cevir("En çok okunan tür"),favori?cevir(favori):"—"));
    if(document.activeElement!==bul("hedef-sayi"))bul("hedef-sayi").value=sunucuVerisi.hedef;
    bul("hedef-ilerleme").max=sunucuVerisi.hedef;bul("hedef-ilerleme").value=yillik;bul("hedef-metin").textContent=yillik+" / "+sunucuVerisi.hedef+" · "+Math.round(yillik/sunucuVerisi.hedef*100)+"%";
    const kisisel=bul("kisisel-okuma-listesi");kisisel.replaceChildren();
    const secilenler=durumlar.filter(d=>d.durum!=="okunmadi");
    if(!secilenler.length)kisisel.append(oge("p",cevir("Henüz okuma listen yok.")));
    for(const d of secilenler){
        const satir=oge("article",undefined,"veri-satir");const bag=oge("a",d.ad);bag.href=kitapSayfaAdresi(d.kitap);
        satir.append(bag,oge("p",d.yazar+" · "+cevir(okumaEtiketi(d.durum))));kisisel.append(satir);
    }
    const liste=bul("okuma-listesi");liste.replaceChildren();if(!g.length)liste.append(oge("p",cevir("Henüz okuma geçmişin yok.")));
    for(const k of g){
        const satir=oge("article",undefined,"veri-satir");satir.append(oge("strong",k.ad),oge("p",k.yazar+" · "+tarihYaz(k.alis)+" → "+tarihYaz(k.iadeEdildi||k.iade)));
        if(k.iadeEdildi)satir.append(veriDugmesi(k.okundu?"Okundu işaretini kaldır":"Okudum",()=>sunucuIslemi("okundu",{numara:k.numara,okundu:!k.okundu})));
        else satir.append(oge("small",cevir("Ödünç alındı")));liste.append(satir);
    }
}
bul("hedef-form").addEventListener("submit",e=>{e.preventDefault();sunucuIslemi("hedef",{hedef:Number(bul("hedef-sayi").value)});});
function bildirimMerkeziGuncelle(){
    const liste=bul("bildirim-listesi"),bildirimler=sunucuVerisi.bildirimler;
    const sayi=bildirimler.filter(b=>!b.okundu).length;bul("bildirim-rozet").hidden=!sayi;bul("bildirim-rozet").textContent=sayi;
    bul("bildirim-tum").hidden=!girisYapan||!sayi;
    liste.replaceChildren();
    if(!girisYapan){liste.append(oge("p",cevir("Önce giriş yap.")));return;}
    if(!bildirimler.length)liste.append(oge("p",cevir("Henüz bildirimin yok.")));
    for(const b of bildirimler){
        const satir=oge("article",undefined,"veri-satir"+(b.okundu?"":" okunmamis"));
        satir.append(oge("p",cevir(b.anahtar,JSON.parse(b.bilgi))),oge("small",new Date(b.tarih).toLocaleString(aktifDil)));
        const eylem=oge("div",undefined,"veri-eylem");if(!b.okundu)eylem.append(veriDugmesi("Okundu",()=>sunucuIslemi("bildirim",{numara:b.numara,islem:"okundu"})));
        eylem.append(veriDugmesi("Sil",()=>sunucuIslemi("bildirim",{numara:b.numara,islem:"sil"})));satir.append(eylem);liste.append(satir);
    }
}
bul("bildirim-merkez-ac").addEventListener("click",()=>{bildirimMerkeziGuncelle();bul("bildirim-merkez").showModal();});
bul("bildirim-tum").addEventListener("click",()=>sunucuIslemi("bildirim",{islem:"tum"}));
function ekranlariGuncelle(){yorumlariGuncelle();okumaGuncelle();bildirimMerkeziGuncelle();modalOkumaGuncelle();if(incelenenKitap)modalKaynakYaz(incelenenKitap);}
async function sunucuyuYenile(){
    if(islemSuruyor)return;
    islemSuruyor=true;
    try{
        const bilgi=await apiIstek("durum");
        const fark=JSON.stringify(bilgi)!==JSON.stringify(sunucuVerisi);
        if(!veriYuklendi||fark){sunucuVerisiniUygula(bilgi);if(!veriYuklendi)yorumlariGuncelle(true);}
        veriYuklendi=true;
    } catch(hata){if(!veriYuklendi)bildirimGoster("Sunucu bağlantısı yok. node sunucu.js ile başlat.");}
    finally{islemSuruyor=false;}
}
if(location.protocol==="file:"){
    bildirimGoster("Sunucu bağlantısı yok. node sunucu.js ile başlat.");
}else{
    sunucuyuYenile();setInterval(sunucuyuYenile,5000);
}

// ---------- Kişisel kitap durumları ve internet kaynakları ----------
const kaynakOnbellek=new Map(), kaynakIstekleri=new Map();
let hazirKapaklar={};
function okumaEtiketi(durum){return ({okunmadi:"Henüz okumadım",liste:"Okumak istiyorum",okuyor:"Okuyorum",okundu:"Okudum"})[durum]||"Henüz okumadım";}
function kitapOkumaDurumu(kod){
    const d=(sunucuVerisi.okumaDurumlari||[]).find(x=>x.kitap===kod);
    return d?d.durum:sunucuVerisi.gecmis.some(x=>x.kitap===kod&&x.okundu)?"okundu":"okunmadi";
}
function kitapSayfaAdresi(kod){return "kitaplar/kitap-"+kod+".html?dil="+aktifDil;}
function modalOkumaGuncelle(){
    if(!incelenenKitap)return;
    bul("modal-okuma-durum").disabled=!girisYapan;
    bul("modal-okuma-durum").value=girisYapan?kitapOkumaDurumu(incelenenKitap.dataset.kitap):"okunmadi";
    bul("modal-okuma-giris").hidden=!!girisYapan;
}
bul("okuma-filtre").addEventListener("change",filtreyiYenile);
bul("modal-okuma-durum").addEventListener("change",async function(){
    if(!incelenenKitap||!girisYapan)return;
    if(await sunucuIslemi("okuma-durumu",{kitap:incelenenKitap.dataset.kitap,durum:this.value},"modal-okuma-mesaj"))mesajGoster("modal-okuma-mesaj","Kaydedildi.","basarili");
});
bul("modal-okuma-giris").addEventListener("click",()=>{bekleyenKitap=incelenenKitap;bul("kitap-pencere").close();uyelikAc("giris");});
function kaynakGetir(kart){
    const kod=kart.dataset.kitap;
    if(kaynakOnbellek.has(kod))return Promise.resolve(kaynakOnbellek.get(kod));
    if(kaynakIstekleri.has(kod))return kaynakIstekleri.get(kod);
    const istek=apiIstek("kitap-kaynak/"+kod).then(veri=>{kaynakOnbellek.set(kod,veri);return veri;}).catch(()=>null).finally(()=>kaynakIstekleri.delete(kod));
    kaynakIstekleri.set(kod,istek);return istek;
}
function kapakKartaYaz(kart,veri){
    if(!veri?.kapak)return;
    const yuva=kart.querySelector(".kitap-kapak");if(yuva.querySelector("img"))return;
    const img=document.createElement("img");img.alt=kart.querySelector(".kitap-adi").textContent;img.className="gercek-kapak";img.loading="lazy";
    img.addEventListener("error",()=>img.remove());img.src=veri.kapak;yuva.append(img);
}
function modalKaynakYaz(kart){
    const kod=kart.dataset.kitap,kitap=kitabinAciklamalari(kart),veri=kaynakOnbellek.get(kod),kapak=veri?.kapak?veri:hazirKapaklar[kod];
    bul("tam-kitap-sayfasi").href=kitapSayfaAdresi(kod);
    bul("google-kitap-link").href=veri?.googleBaglanti||"https://books.google.com/books?q="+encodeURIComponent(kitap.ad+" "+kitap.yazar);
    const img=bul("modal-kapak");bul("modal-kapak-yedek").textContent=kitap.ad+" · "+kitap.yazar;img.alt=kitap.ad;
    if(kapak?.kapak){if(img.getAttribute("src")!==kapak.kapak){img.hidden=false;img.src=kapak.kapak;}bul("modal-kapak-kaynak").textContent=[kapak.kapakKaynak,kapak.kapakBaskiAdi].filter(Boolean).join(" · ");}
    else{img.hidden=true;img.removeAttribute("src");bul("modal-kapak-kaynak").textContent=cevir(veri?"Kapak bulunamadı":"Kapak aranıyor…");}
    bul("google-puan").textContent=veri?.googlePuan?"★ "+veri.googlePuan+" / 5 · "+cevir("{sayi} değerlendirme",{sayi:veri.googleSayi??"—"}):cevir(veri?"Google Books puanı mevcut değil.":"Kaynaklar aranıyor…");
    bul("dis-kitap-veri").textContent=veri?[veri.isbn&&"ISBN: "+veri.isbn,veri.sayfa&&cevir("{sayi} sayfa",{sayi:veri.sayfa}),veri.yayinevi,veri.tarih].filter(Boolean).join(" · "):"";
    modalOkumaGuncelle();
}
bul("modal-kapak").addEventListener("error",function(){this.hidden=true;});
function modalKaynakGuncelle(kart){
    mesajGoster("modal-okuma-mesaj","","");modalKaynakYaz(kart);
    kaynakGetir(kart).then(veri=>{kapakKartaYaz(kart,veri);if(incelenenKitap===kart)modalKaynakYaz(kart);});
}
// Yalnızca görüntü alanındaki kartlar sorgulanır; arka arkaya istekler sunucuda sıraya alınır.
const kapakGozlemci=new IntersectionObserver(girisler=>{
    for(const g of girisler)if(g.isIntersecting){
        const kart=g.target.closest(".kitap-kart");kapakGozlemci.unobserve(g.target);
        kaynakGetir(kart).then(veri=>kapakKartaYaz(kart,veri));
    }
},{rootMargin:"120px"});
kitapKartlari.forEach(k=>kapakGozlemci.observe(k.querySelector(".kitap-kapak")));
const donusKitap=new URLSearchParams(location.search).get("kitap");
const dilParametre=new URLSearchParams(location.search).get("dil");
if(dilKodlari.includes(dilParametre)){bul("dil-secimi").value=dilParametre;dilGuncelle(dilParametre);}
if(/^\d{3}$/.test(donusKitap||""))setTimeout(()=>{if(!girisYapan)uyelikAc("giris");},500);

apiIstek("kapak-listesi").then(veri=>{
    hazirKapaklar=veri;
    kitapKartlari.forEach(k=>kapakKartaYaz(k,veri[k.dataset.kitap]));
    if(incelenenKitap)modalKaynakYaz(incelenenKitap);
}).catch(()=>{});

// Açılır menü kısayolları ve okuma süresi.
// Menü bağlantıları: gerçek bölüm adresleri ve üyelik pencereleri.
function menuHedefi(hedef = location.hash) {
    if (hedef === "#giris-yap") { bul("ust-giris").click(); return; }
    if (hedef === "#kayit-ol") { if (!girisYapan) uyelikAc("kayit"); else bildirimGoster("Giriş yapıldı"); return; }
    if (hedef === "#tema") { bul("tema-dugmesi").click(); return; }
    if (hedef === "#favorilerim") { bul("filtre-temizle").click(); if (!sadeceFavoriler) favoriFiltre.click(); }
    if (hedef === "#katalog" && sadeceFavoriler) favoriFiltre.click();
    if (["#istatistiklerim", "#okuma-listesi-hedef", "#kisisel-okuma-listesi-hedef"].includes(hedef)) okumaGuncelle();
    const alan = bul(hedef.slice(1));
    if (alan) alan.scrollIntoView({block:"start"});
}
document.addEventListener("click", function(e) {
    const bag = e.target.closest('a[href^="#"]');
    if (!bag) return;
    const hedef = bag.getAttribute("href");
    if (["#giris-yap", "#kayit-ol", "#tema"].includes(hedef)) { e.preventDefault(); menuHedefi(hedef); }
    else if (bag.classList.contains("menu-baglanti")) { e.preventDefault(); history.pushState(null,"",hedef); menuHedefi(hedef); }
});
window.addEventListener("hashchange", () => menuHedefi());
if (location.hash) menuHedefi();
bul("okuma-sure-ekle").addEventListener("click",()=>{const alan=bul("okuma-dakika");if(alan.reportValidity())sunucuIslemi("okuma-sure",{dakika:Number(alan.value)});});
