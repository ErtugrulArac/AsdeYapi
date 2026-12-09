import { CONTACT } from "@/lib/contact";
export const GIYOTIN_WHATSAPP_URL = `${CONTACT.whatsapp}?text=${encodeURIComponent("Merhaba, motorlu giyotin cam için bilgi ve teklif almak istiyorum. Alanın fotoğrafını ve yaklaşık ölçülerini gönderebilirim.")}`;
export const CAM_BALKON_WHATSAPP_URL = GIYOTIN_WHATSAPP_URL;
export const CAM_BALKON_FAQS = [
  {
    question: "8 mm tek cam ile çift camlı giyotin arasında ne fark var?",
    answer: "8 mm tek cam, tek bir cam levhasıdır; çift camda ise iki cam tabakası arasında kapalı bir boşluk bulunur. Çift cam bu yapısıyla cam yüzeyinden ısı geçişini azaltmaya yardımcı olur.",
  },
  {
    question: "Üst katta dış cam yüzeyini içeriden temizleyebilir miyim?",
    answer: "İçeriden temizlik için buna uygun, silinebilir bir mekanizma gerekir. Her giyotin modelinde bu özellik bulunmaz; sunabildiğimiz sistemde dış yüzeye erişimin nasıl sağlandığını görüşmede netleştiriyoruz.",
  },
  {
    question: "Terasımın bir bölümünü diğerinden bağımsız açabilir miyim?",
    answer: "Bağımsız açılma, cephenin ayrı kontrol edilen bölümlerle kurulmasına bağlıdır. İstediğiniz kullanımın cephe ölçülerinize ve sistem seçeneklerine uygunluğunu ölçü aşamasında birlikte belirliyoruz.",
  },
  {
    question: "Ölçüyü kendim almak zorunda mıyım?",
    answer: "Hayır. Kesin ölçüyü keşifte biz alıyoruz; elinizde varsa yaklaşık en ve yüksekliği ilk görüşmede paylaşabilirsiniz.",
  },
  {
    question: "Giyotin camı siz mi üretiyor ve monte ediyorsunuz?",
    answer: "Evet. Bursa’da ölçüye özel motorlu giyotin cam sistemi üretiyor ve montajını yapıyoruz.",
  },
] as const;
