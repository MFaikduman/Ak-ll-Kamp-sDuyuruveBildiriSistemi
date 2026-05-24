# Akıllı Kampüs Duyuru ve Bildirim Yönetim Sistemi

Bu proje, BİL 3204 Yazılım Mimari ve Tasarımı final ödevi için hazırlanmış React + TypeScript + Vite uygulamasıdır. Uygulama, kampüs duyurularının hedef kullanıcı gruplarına gönderilmesini simüle ederken Observer Pattern, Factory Pattern, Singleton Pattern ve katmanlı mimari yaklaşımını görünür hale getirir.

## Projenin amacı

Amaç yalnızca çalışan bir arayüz yapmak değildir. Proje, bir duyurunun yönetici panelinden oluşturulması, yayınlanması, observer kullanıcılar tarafından alınması, kullanıcı tercihine göre bildirim kanalının seçilmesi ve tüm kayıtların tek merkezde tutulması akışını ders anlatımına uygun şekilde göstermeyi hedefler.

Uygulamada örnek kullanıcılar:

- Ahmet Yılmaz / Student / Email
- Zeynep Kaya / Student / Push
- Mehmet Demir / Teacher / SMS

## Kullanılan teknolojiler

- React
- TypeScript
- Vite
- localStorage
- lucide-react
- GitHub Pages uyumlu statik build

## Katmanlı mimari

Proje dosyaları sorumluluklarına göre dört ana katmana ayrılmıştır:

- `src/domain`: Enum değerleri, interface tanımları, temel modeller ve observer sınıfları.
- `src/application`: Factory sınıfları ve duyuru yayınlama servisleri.
- `src/infrastructure`: Bildirim kanalları, localStorage repository ve Singleton NotificationCenter.
- `src/presentation`: React sayfaları, componentler ve arayüz stilleri.

Bu ayrım sayesinde iş kuralları, teknik altyapı ve arayüz birbirinden bağımsız incelenebilir.

## Observer Pattern nerede kullanıldı?

Observer Pattern şu dosyalarda kullanılır:

- `src/application/services/AnnouncementPublisher.ts`
- `src/domain/models/UserObservers.ts`
- `src/domain/interfaces/IAnnouncementObserver.ts`

`AnnouncementPublisher`, sisteme kayıtlı observer nesnelerini tutar. `StudentObserver` ve `TeacherObserver`, yeni bir duyuru yayınlandığında otomatik olarak `update` metodu üzerinden bilgilendirilir. Hedef kitle `All`, `Student` veya `Teacher` olarak seçilebilir.

## Factory Pattern nerede kullanıldı?

Factory Pattern iki ayrı noktada gösterilir:

- `src/application/factories/AnnouncementFactory.ts`
- `src/application/factories/NotificationFactory.ts`

`AnnouncementFactory`, seçilen duyuru tipine göre `ExamAnnouncement`, `EventAnnouncement`, `FoodMenuAnnouncement` veya `LibraryAnnouncement` nesnesi üretir.

`NotificationFactory`, kullanıcının bildirim tercihine göre `EmailNotification`, `SmsNotification` veya `PushNotification` nesnesi üretir.

## Singleton Pattern nerede kullanıldı?

Singleton Pattern şu dosyada kullanılır:

- `src/infrastructure/singleton/NotificationCenter.ts`

`NotificationCenter`, uygulama genelinde tek örnek olarak çalışan merkezi bildirim kayıt sınıfıdır. Tüm loglar burada toplanır, localStorage ile saklanır ve konsola çıktı olarak yazılır. Singleton yalnızca merkezi log yönetimi ihtiyacı için kullanılmıştır.

## Çalışan senaryo

1. Yönetici panelinden duyuru tipi, hedef kullanıcı tipi, başlık ve içerik seçilir.
2. `AnnouncementFactory`, seçilen tipe uygun duyuru nesnesini oluşturur.
3. `AnnouncementPublisher`, duyuruyu yayınlar.
4. `StudentObserver` ve `TeacherObserver`, hedef kitleye göre duyuruyu alır.
5. `NotificationFactory`, her kullanıcının tercih ettiği bildirim kanalını oluşturur.
6. `EmailNotification`, `SmsNotification` veya `PushNotification` bildirimi simüle eder.
7. `NotificationCenter`, oluşan logları tek merkezde saklar.
8. Loglar ekrandaki Bildirim Log Merkezi panelinde ve tarayıcı konsolunda görünür.

Arayüzdeki “Demo Senaryoyu Çalıştır” butonu bu akışı tek tıklamayla başlatır.

## Çalıştırma komutları

```bash
npm install
npm run dev
```

Production build almak için:

```bash
npm run build
```

Build çıktısı `dist` klasöründe oluşur.

## GitHub Pages yayınlama adımları

1. Projeyi GitHub reposuna gönderin.
2. Bağımlılıkları kurun:

```bash
npm install
```

3. Build alın:

```bash
npm run build
```

4. GitHub Pages için deploy komutunu çalıştırın:

```bash
npm run deploy
```

`vite.config.ts` içinde `base: "./"` ayarı bulunduğu için uygulama GitHub Pages altında repo yolundan bağımsız çalışabilir.

## Arka plan görseli

CSS içinde `src/assets/background.png` kullanılabilecek şekilde arka plan değişkeni tanımlanmıştır. Bu dosya yoksa koyu mavi, mor ve siyah gradient fallback otomatik olarak çalışır.

## Video anlatımında söylenecek kısa açıklama

Bu projede bir kampüs duyuru sistemi üzerinden üç temel tasarım desenini gösteriyorum. Yönetici bir duyuru oluşturduğunda önce Factory Pattern ile duyuru nesnesi üretiliyor. Sonra AnnouncementPublisher, Observer Pattern sayesinde sisteme kayıtlı StudentObserver ve TeacherObserver nesnelerini bilgilendiriyor. Her kullanıcının bildirim tercihi NotificationFactory ile uygun Email, SMS veya Push kanalına dönüştürülüyor. Son olarak tüm bildirim kayıtları Singleton olarak tasarlanan NotificationCenter içinde merkezi şekilde tutuluyor. Kod yapısı Domain, Application, Infrastructure ve Presentation katmanlarına ayrıldığı için sistem hem okunabilir hem de genişletilebilir bir mimariye sahip.
