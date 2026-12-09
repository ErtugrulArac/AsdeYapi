import { CONTACT } from "@/lib/contact";
export const GIYOTIN_WHATSAPP_URL = `${CONTACT.whatsapp}?text=${encodeURIComponent("Merhaba, motorlu giyotin cam için bilgi ve teklif almak istiyorum. Alanın fotoğrafını ve yaklaşık ölçülerini gönderebilirim.")}`;
export const CAM_BALKON_WHATSAPP_URL = GIYOTIN_WHATSAPP_URL;
export const CAM_BALKON_FAQS = [
  { question: "Motorlu giyotin cam nasıl açılıp kapanır?", answer: "Cam paneller motorlu mekanizmayla dikey hareket eder. Hareketli paneller açık konumda alt sabit camın hizasında toplanır; kumandayla yükseltilerek açıklık kapatılır." },
  { question: "Balkonum veya terasım için uygun mu?", answer: "Uygunluk, açıklığın en ve yüksekliği ile zemin, tavan ve yan yüzeylere göre değerlendirilir. Bursa’daki uygulama adresinizi ve alanın fotoğrafını paylaşarak görüşmeye başlayabilirsiniz." },
  { question: "Kafe ve restoranlarda kullanılabilir mi?", answer: "Giyotin cam, kafe ve restoranların açık alanlarında değerlendirilebilir. Açıklıkların bölümlendirilmesi ve montaj planı işletmenin kullanım ihtiyacıyla birlikte ele alınır." },
  { question: "Giyotin cam fiyatı nasıl hesaplanır?", answer: "Ölçüler, panel bölümleri, cam, profil, motor ve montaj koşulları birlikte değerlendirilerek projeye özel teklif hazırlanır." },
  { question: "Sadece fotoğraf göndererek kesin teklif alabilir miyim?", answer: "Fotoğraf ilk değerlendirme içindir. Kesin teklif için yerinde ölçü ve uygulama detaylarının netleşmesi gerekir." },
  { question: "Cam kalınlığı ve motor seçimi nedir?", answer: "Bu detaylar açıklık ölçüleri ve sistem seçimine göre teklif aşamasında belirlenir. Projenize ait cam, profil ve motor bilgisini birlikte netleştirelim." },
  { question: "Üretim ve montaj süresi ne kadar?", answer: "Teslim ve montaj planı, sistem detayları ve iş programına göre teklif aşamasında teyit edilir." },
  { question: "Teklif görüşmesi için ne göndermeliyim?", answer: "Alanın genel fotoğrafını, varsa yaklaşık en ve yüksekliğini, Bursa’daki ilçenizi ve alanı nasıl kullanmak istediğinizi WhatsApp’tan gönderebilirsiniz." },
  { question: "Bursa’da hangi adreslere uygulama yapılıyor?", answer: "Uygulama adresinizi paylaşın; keşif, ulaşım ve montaj planını adresinize göre birlikte teyit edelim." },
] as const;
