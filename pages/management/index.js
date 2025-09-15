import React, { Fragment, useState } from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import PageTitle from '../../components/pagetitle';
import Footer from '../../components/footer';
import Scrollbar from '../../components/scrollbar';
import Logo from '/public/images/logo.png';

// Yönetim görselleri
import imgBaskan from '/public/images/yonetim-kurulu/yonetim-kurulu-baskani.png';
import imgAhmetTaylan from '/public/images/yonetim-kurulu/ahmet-taylan.jpg';
import imgAliAlp from '/public/images/yonetim-kurulu/ali-alp.jpg';
import imgAhmetCengiz from '/public/images/yonetim-kurulu/ahmet-cengiz.jpg';
import imgAhmetYilmaz from '/public/images/yonetim-kurulu/ahmet-yilmaz.png';
import imgHalitSerhan from '/public/images/yonetim-kurulu/halit-serhan.png';
import imgYusufKenan from '/public/images/yonetim-kurulu/yusuf-kenan.jpg';
import imgSerdarHuseyin from '/public/images/yonetim-kurulu/serdar-huseyin.jpg';
import imgSuleymanOzdemir from '/public/images/yonetim-kurulu/suleyman-ozdemir.jpg';
import imgMuhsinGunyeli from '/public/images/yonetim-kurulu/muhsin-gunyeli.jpg';
import imgResitGursel from '/public/images/yonetim-kurulu/reset-gursel.png';

const Management = () => {
    // Modal gösterimi için seçili üye
    const [selected, setSelected] = useState(null);

    // Kart bileşeni: yalnızca isim + ünvan; tıklanınca detay modalı açılır
    const MemberCard = ({ member }) => {
        return (
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12 d-flex">
                <button
                    type="button"
                    className="wpo-team-item"
                    style={{ width: '100%', textAlign: 'left', background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
                    onClick={() => setSelected(member)}
                    aria-label={`${member.name} detayını aç`}
                >
                    {member.img ? (
                        <div className="wpo-team-img" style={{ position: 'relative', width: '100%', height: 260, overflow: 'hidden', borderRadius: 8 }}>
                            <Image src={member.img} alt={member.name} placeholder="blur" fill style={{ objectFit: 'cover' }} />
                        </div>
                    ) : (
                        <div className="wpo-team-img" aria-hidden="true" style={{ width: '100%', height: 260, borderRadius: 8, background: '#f3f3f3' }} />
                    )}
                    <div className="wpo-team-content">
                        <h2 style={{ fontSize: '1.1rem', lineHeight: 1.2, marginBottom: 6 }}>{member.name}</h2>
                        <span style={{ display: 'block', minHeight: 40 }}>{member.title}</span>
                    </div>
                </button>
            </div>
        );
    };

    // Detay kartı/modal: solda metin, sağda görsel
    const MemberModal = ({ member, onClose }) => {
        if (!member) return null;
        const hasBio = Boolean(member.bio && member.bio.trim().length > 0);
        return (
            <div
                className="member-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`${member.name} detayı`}
                onClick={onClose}
                style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1050,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, margin: '12px',
                }}
            >
                <div
                    className="member-modal-inner container"
                    onClick={(e) => e.stopPropagation()}
                    style={{ background: '#fff', borderRadius: 8, maxWidth: 1000, width: '100%', boxShadow: '0 10px 30px rgba(0,0,0,.2)' }}
                >
                    <div className="row g-0">
                        <div className="col-12 d-flex justify-content-end">
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Kapat"
                                style={{ background: 'transparent', border: 0, fontSize: 28, lineHeight: 1, padding: 12, cursor: 'pointer' }}
                            >
                                ×
                            </button>
                        </div>
                        <div className={member.img ? 'col-md-6 order-2 order-md-1' : 'col-12'} style={{ padding: '0 24px 24px 24px' }}>
                            <div style={{ paddingRight: 0 }}>
                                <h3 style={{ marginTop: 0, marginBottom: 8 }}>{member.name}</h3>
                                <p style={{ marginTop: 0, color: '#666', fontWeight: 500 }}>{member.title}</p>
                                {hasBio ? (
                                    <div style={{ whiteSpace: 'pre-line' }}>{member.bio}</div>
                                ) : (
                                    <div style={{ color: '#777' }}>Bu üye için detaylı bilgi yakında eklenecektir.</div>
                                )}
                            </div>
                        </div>
                        {member.img && (
                            <div className="col-md-6 order-1 order-md-2" style={{ padding: '0 24px 24px 24px' }}>
                                <div style={{ borderRadius: 8, overflow: 'hidden' }}>
                                    <Image src={member.img} alt={member.name} placeholder="blur" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    // Yönetim Kurulu Üyeleri
    const yonetimKurulu = [
        {
            name: 'Av. Mehmet ÇAKIRCA',
            title: 'Yönetim Kurulu Başkanı ve Mütevelli Heyet Başkanı',
            img: imgBaskan,
            bio:
                'Mart 1943 Samsun Bafra doğumlu. Çocukluğu dini eğitimle geçiyor. İlkokul ve ortaokul hariçten imtihanla verilip, Bakırköy Lisesi\'nde lise tahsili yapılıyor. Bu arada lise yıllarında 9 arkadaşıyla birlikte Bakırköy Komünizmle Mücadele Derneği kuruluyor. Burada sosyal faaliyetler yapılıyor. Lise bitince Diyanet’in memuriyet imtihanına giriyor. Zeytinburnu ve Beşiktaş müftülüklerinde memur olarak çalışıyor. Bu arada üniversitede öğrenci olayları, boykotlar, öğrenci hareketleri yoğun şekilde yaşanmakta. 1972 yılında İstanbul Üniversitesi Hukuk Fakültesi’ni bitiriyor. Avukatlık stajını yaptıktan sonra Sultanahmet Divanyolu’nda avukatlığa fiilen başlıyor. O yıllar anarşi yılları; öğrenci hareketleri, hemen hemen her gün bir gencimizin şehadetine şahit olunuyor. O terör ve anarşi yıllarında davasına baktığı, yakından ilgilendiği öğrencilerden 37 tanesi şehadet mertebesine erişiyor. Onlar bir ölüyor fakat biz bin kere ölüyoruz. Kahroluyoruz. Gecemiz gündüzümüz, vatanın selameti için aralıksız gayret içinde geçiyor. Memleketimizi çağdaş medeniyet seviyesinin önüne geçirmek gayesiyle hayatımızı devam ettiriyoruz. Daha sonra vakfımızın banisi Hacı İsmail Kurt ile tanışma ve üniversite kurma çalışmaları gündeme geliyor. Çalışmalar ikmal edilerek üniversite için gerekli menkul ve gayrimenkul tahsisleri yapılıp, YÖK’e müracaat sürecinde Hacı İsmail Kurt rahmete kavuşuyor. Ve kurmak istediğimiz üniversite düşüncesi sekteye uğruyor. Neticede vakfımız, öğrenci yetiştirmek, burs vermek, kabiliyetli öğrencileri bulup yetiştirip milletin hizmetine sunma misyonuyla devam etmektedir.',
        },
        {
            name: 'Reşat GÜREL',
            title: 'Yönetim Kurulu Başkan Yardımcısı',
            img: imgResitGursel,
            bio:
                'Son Osmanlı Mebusan Meclisi Cebelibereket Mebusu Müderris Reşit Efendi torunu ve Kurtuluş Savaşı Gazisi Muhammet Hoca’nın oğlu olarak 1950 yılında Osmaniye’de doğdu. Annesi Kuvay-ı Milliye ileri gelenlerinden Ali Bekiroğlu Dede Efendi’nin kızı Hatice’dir. 1975 yılında AÜ DTCF’den Tarih Öğretmeni olarak mezun oldu. 2000 yılında emekliye ayrıldıysa da eğitimden ayrılmadı. 2025 yılı Temmuz’unda Kalem Vakfı Okulları’nda Eğitimci Yazarlığının 50. yılı kutlandı. 1985’ten bu yana çocuk şenlikleri ve geleneksel oyunlar gibi pek çok faaliyette yer aldı; HİKEV çatısı altında projeleri sürdürmektedir. Evli ve üç çocuk babasıdır.',
        },
        {
            name: 'Alper İrfan BAY',
            title: 'Yönetim Kurulu Başkan Yardımcısı',
            img: null,
            bio: '',
        },
        {
            name: 'Av. Ahmet TAYLAN',
            title: 'Yönetim Kurulu Üyesi',
            img: imgAhmetTaylan,
            bio:
                'Kırklareli Sağlık Meslek Lisesi ve Marmara Üniversitesi Hukuk Fakültesi mezunudur. Sağlık Bakanlığı İstanbul İl Sağlık Müdürlüğü’nde sağlık memuru olarak görev yapmıştır. Hâlen İstanbul 2 No’lu Baro’ya bağlı olarak avukatlık mesleğini sürdürmektedir.',
        },
        {
            name: 'Muhlis AKSU',
            title: 'Yönetim Kurulu Üyesi',
            img: null,
            bio: '',
        },
    ];

    // Mütevelli Heyet Üyeleri
    const mutevelliHeyeti = [
        { name: 'Mehmet ÇAKIRCA', title: 'Mütevelli Heyet Başkanı', img: imgBaskan, bio: '' },
    { name: 'Reşat GÜREL', title: 'Mütevelli Heyet Üyesi', img: null, bio: '' },
    { name: 'Alper İrfan BAY', title: 'Mütevelli Heyet Üyesi', img: null, bio: '' },
        { name: 'Ahmet TAYLAN', title: 'Mütevelli Heyet Üyesi', img: imgAhmetTaylan, bio: '' },
    { name: 'Muhlis AKSU', title: 'Mütevelli Heyet Üyesi', img: null, bio: '' },
        { name: 'Av. Ahmet Cengiz TANGÖREN', title: 'Mütevelli Heyet Üyesi', img: imgAhmetCengiz, bio: '' },
        { name: 'Dr. Halit Serhan ERCİVELEK', title: 'Mütevelli Heyet Üyesi', img: imgHalitSerhan, bio: '' },
    { name: 'Osman ACUN', title: 'Mütevelli Heyet Üyesi', img: null, bio: '' },
        { name: 'Muhsin GÜNYELİ', title: 'Mütevelli Heyet Üyesi', img: imgMuhsinGunyeli, bio: '' },
        { name: 'Süleyman ÖZDEMİR', title: 'Mütevelli Heyet Üyesi', img: imgSuleymanOzdemir, bio: '' },
        { name: 'Serdar Hüseyin YILDIRIM', title: 'Mütevelli Heyet Üyesi', img: imgSerdarHuseyin, bio: '' },
    { name: 'Ünsal SÖZBİR', title: 'Mütevelli Heyet Üyesi', img: null, bio: '' },
        {
            name: 'Av. Ali Alp',
            title: 'Mütevelli Heyet Üyesi',
            img: imgAliAlp,
            bio:
                '1976 yılında Trabzon’da doğmuştur. İlk ve orta öğrenimini Trabzon’da tamamlamış, Selçuk Üniversitesi Hukuk Fakültesi’nden mezun olmuştur. 26 yıldır İstanbul’da serbest avukatlık yapmaktadır. Evli ve iki çocuk babasıdır. Vakfın ana kurucu iradesinin uzun yıllar avukatlığını yürütmüş olup, kuruluşundan itibaren vakfın Mütevelli Heyeti üyesidir.',
        },
        { name: 'Av. Ahmet YILMAZ', title: 'Mütevelli Heyet Üyesi', img: imgAhmetYilmaz, bio: '' },
        { name: 'Av. Yusuf Kenan ÖZDOĞAN', title: 'Mütevelli Heyet Üyesi', img: imgYusufKenan, bio: '' },
    ];

    return (
        <Fragment>
            <Navbar Logo={Logo} />
            <PageTitle pageTitle={'Yönetim'} pagesub={'Hikevimiz'} pageTop={'Yönetim'} />

            {/* Yönetim Kurulu */}
            <div className="wpo-team-area-s2 section-padding container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center">
                        <div className="wpo-section-title">
                            <span>Yönetim Kurulu</span>
                            <h2>Yönetim Kurulu Üyeleri</h2>
                        </div>
                    </div>
                </div>
                <div className="wpo-team-wrap">
                    <div className="team-items">
                        <div className="row">
                            {yonetimKurulu.map((m) => (
                                <MemberCard key={m.name} member={m} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mütevelli Heyeti */}
            <div className="wpo-team-area-s2 section-padding container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center">
                        <div className="wpo-section-title">
                            <span>Mütevelli Heyeti</span>
                            <h2>Mütevelli Heyet Üyeleri</h2>
                        </div>
                    </div>
                </div>
                <div className="wpo-team-wrap">
                    <div className="team-items">
                        <div className="row">
                            {mutevelliHeyeti.map((m) => (
                                <MemberCard key={m.name} member={m} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Detay Modal */}
            <MemberModal member={selected} onClose={() => setSelected(null)} />

            <Footer />
            <Scrollbar />
        </Fragment>
    );
};

export default Management;
