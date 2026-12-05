/* techlight-shop: візуальні фільтри каталогу (фото рукояток / поверхні, кнопки розмірів, значки особливостей) */
(function () {
  var IM = '/content/images/';
  // параметр -> вигляд
  var KIND = { rukojatki: 'ph', poverkhnia: 'ph', dovzhyna: 'chip', rizhe_drit: 'chip', osoblyvosti: 'ic', zakhvat_trub: 'chip', obtyskaie: 'ph', pereriz: 'chip', rizhe_kabel: 'chip', profil: 'chip', rozmir_kliucha: 'chip', kvadrat: 'chip', typ_kilets: 'ic', d_kiltsia: 'chip', kinchyky_kilets: 'chip', forma_pintseta: 'chip', kinchyky_pintseta: 'chip', material: 'chip', zakhvat_haiok: 'chip', rizhe_kabel_d: 'chip', rizhe_miakyi: 'chip', zachyst_d: 'chip' };
  var FID = { 6598: 'rukojatki', 6599: 'dovzhyna', 6600: 'poverkhnia', 6601: 'rizhe_drit', 6602: 'osoblyvosti', 6603: 'zakhvat_trub', 6604: 'obtyskaie', 6605: 'pereriz', 6606: 'rizhe_kabel', 6607: 'profil', 6608: 'rozmir_kliucha', 6609: 'kvadrat', 6610: 'typ_kilets', 6611: 'd_kiltsia', 6612: 'kinchyky_kilets', 6613: 'forma_pintseta', 6614: 'kinchyky_pintseta', 6615: 'material', 6616: 'zakhvat_haiok', 6617: 'rizhe_kabel_d', 6618: 'rizhe_miakyi', 6619: 'zachyst_d' };
  // фото: [файл 240×240, background-size, background-position]
  var H = '240x240l80nn0/', HS = '165%', HP = '100% 52%', SS = '280%', SP = '0% 48%';
  var PH = {
    // що обтискає: фото наших витратних матеріалів KNIPEX, для решти — малюнок
    'гільзи ншві (з ізолятором)': [IM + '34/' + H + '94036509968371.webp', 'auto 118%', '50% 50%'],
    'гільзи ншв (без ізолятора)': [IM + '12/' + H + '74950780861457.webp', 'auto 118%', '50% 50%'],
    'здвоєні гільзи ншві(2)': [IM + '3/' + H + '52337553246582.webp', 'auto 118%', '50% 50%'],
    "ізольовані наконечники та роз'єми": [IM + '4/' + H + '32654347356173.webp', 'auto 118%', '50% 50%'],
    "коаксіальні роз'єми (bnc, tnc, f)": [IM + '19/' + H + '65023236439781.webp', 'auto 118%', '50% 50%'],
    "відкриті неізольовані штекери": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2228%22%20y%3D%2214%22%20width%3D%2234%22%20height%3D%2224%22%20rx%3D%223%22%20fill%3D%22url%28%23m%29%22%20stroke%3D%22%237b7f84%22/%3E%3Cpath%20d%3D%22M30%2017h30M30%2035h30%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.5%22/%3E%3Crect%20x%3D%2262%22%20y%3D%2220%22%20width%3D%2212%22%20height%3D%2212%22%20fill%3D%22url%28%23m%29%22%20stroke%3D%22%237b7f84%22/%3E%3Crect%20x%3D%2274%22%20y%3D%2218%22%20width%3D%2220%22%20height%3D%2216%22%20rx%3D%222%22%20fill%3D%22url%28%23m%29%22%20stroke%3D%22%237b7f84%22/%3E%3Cpath%20d%3D%22M76%2021h16M76%2031h16%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.2%22%20opacity%3D%22.8%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "мідні наконечники тмл і гільзи гмл": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2256%22%20y%3D%2217%22%20width%3D%2244%22%20height%3D%2218%22%20rx%3D%223%22%20fill%3D%22url%28%23c%29%22%20stroke%3D%22%237a4417%22/%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2226%22%20rx%3D%223%22%20ry%3D%229%22%20fill%3D%22%235e3110%22/%3E%3Cpath%20d%3D%22M56%2021%20L44%2022%20Q24%2022%2022%2026%20Q24%2030%2044%2030%20L56%2031Z%22%20fill%3D%22url%28%23c%29%22%20stroke%3D%22%237a4417%22/%3E%3Ccircle%20cx%3D%2231%22%20cy%3D%2226%22%20r%3D%224.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%237a4417%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "сонячні роз'єми mc4": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2212%22%20y%3D%2219%22%20width%3D%2222%22%20height%3D%2214%22%20rx%3D%222%22%20fill%3D%22url%28%23k%29%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2214%22%20width%3D%2240%22%20height%3D%2224%22%20rx%3D%224%22%20fill%3D%22url%28%23k%29%22/%3E%3Cpath%20d%3D%22M42%2014v24M48%2014v24M54%2014v24M60%2014v24%22%20stroke%3D%22%23444%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%2274%22%20y%3D%2217%22%20width%3D%2226%22%20height%3D%2218%22%20rx%3D%223%22%20fill%3D%22url%28%23k%29%22/%3E%3Crect%20x%3D%22100%22%20y%3D%2222%22%20width%3D%2210%22%20height%3D%228%22%20rx%3D%221%22%20fill%3D%22url%28%23m%29%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "конектори rj (western)": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20d%3D%22M30%2012h52v28H30z%22%20fill%3D%22%23dfeef7%22%20fill-opacity%3D%22.85%22%20stroke%3D%22%239fb6c4%22/%3E%3Cpath%20d%3D%22M82%2016h12l4%204v12l-4%204H82z%22%20fill%3D%22%23cfe2ee%22%20stroke%3D%22%239fb6c4%22/%3E%3Crect%20x%3D%2233%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2239%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2245%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2251%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2257%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2263%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2269%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%2275%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%2210%22%20fill%3D%22url%28%23g%29%22/%3E%3Cpath%20d%3D%22M40%2040%20L36%2047%20L76%2047%20L72%2040%22%20fill%3D%22none%22%20stroke%3D%22%239fb6c4%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%2214%22%20y%3D%2222%22%20width%3D%2216%22%20height%3D%228%22%20rx%3D%222%22%20fill%3D%22%238a9aa6%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "точені контакти": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2218%22%20y%3D%2221%22%20width%3D%2244%22%20height%3D%2210%22%20rx%3D%225%22%20fill%3D%22url%28%23g%29%22%20stroke%3D%22%23a07610%22/%3E%3Crect%20x%3D%2262%22%20y%3D%2217%22%20width%3D%2210%22%20height%3D%2218%22%20rx%3D%222%22%20fill%3D%22url%28%23g%29%22%20stroke%3D%22%23a07610%22/%3E%3Crect%20x%3D%2272%22%20y%3D%2219%22%20width%3D%2232%22%20height%3D%2214%22%20rx%3D%222%22%20fill%3D%22url%28%23g%29%22%20stroke%3D%22%23a07610%22/%3E%3Ccircle%20cx%3D%22104%22%20cy%3D%2226%22%20r%3D%224%22%20fill%3D%22%237a5a0a%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "термоусадні з'єднувачі": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2216%22%20y%3D%2220%22%20width%3D%2288%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22url%28%23m%29%22%20stroke%3D%22%237b7f84%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2213%22%20width%3D%2276%22%20height%3D%2226%22%20rx%3D%2210%22%20fill%3D%22%23e8383d%22%20fill-opacity%3D%22.55%22%20stroke%3D%22%23c0282d%22/%3E%3Crect%20x%3D%2228%22%20y%3D%2216%22%20width%3D%2264%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%23fff%22%20opacity%3D%22.45%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    "мініатюрні роз'єми (molex, d-sub)": ['data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2052%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22m%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f4f4f4%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23b9bcc0%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a8e93%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6c79a%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23c8783a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f4f1f%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22k%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23555%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23222%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23111%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff3b0%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23d9a92a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a07610%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%2220%22%20y%3D%2210%22%20width%3D%2280%22%20height%3D%2232%22%20rx%3D%223%22%20fill%3D%22%23f2f0ea%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2226.0%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2226.0%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2238.5%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2238.5%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2251.0%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2251.0%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2263.5%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2263.5%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2276.0%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2276.0%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2288.5%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2288.5%22%20y%3D%2227%22%20width%3D%228%22%20height%3D%229%22%20rx%3D%221%22%20fill%3D%22%23d8d3c4%22%20stroke%3D%22%23bdb7a6%22/%3E%3Crect%20x%3D%2252%22%20y%3D%224%22%20width%3D%2216%22%20height%3D%227%22%20rx%3D%222%22%20fill%3D%22%23e6e2d6%22%20stroke%3D%22%23bdb7a6%22/%3E%3C/svg%3E', 'contain', '50% 50%'],
    'однокомпонентні': [IM + '28/' + H + '16407952893977.webp', HS, HP],
    'пластикові': [IM + '28/' + H + '16407952893977.webp', HS, HP],
    'діелектричні багатокомпонентні': [IM + '5/' + H + '99246719421986.webp', HS, HP],
    'діелектричні однокомпонентні': [IM + '9/' + H + '95330167890957.webp', HS, HP],
    'чорна (фосфатована)': [IM + '28/' + H + '16407952893977.webp', SS, SP],
    'багатокомпонентні': [IM + '32/' + H + '66866322647928.webp', HS, HP],
    'діелектричні vde': [IM + '5/' + H + '99246719421986.webp', HS, HP],
    'діелектричні vde, занурювальні': [IM + '9/' + H + '95330167890957.webp', HS, HP],
    'чорна атраментована': [IM + '28/' + H + '16407952893977.webp', SS, SP],
    'хромована': [IM + '36/' + H + '27176387112339.webp', SS, SP]
  };
  var RU2UA = { 'гильзы ншви (с изолятором)': 'гільзи ншві (з ізолятором)', 'гильзы ншв (без изолятора)': 'гільзи ншв (без ізолятора)', 'сдвоенные гильзы ншви(2)': 'здвоєні гільзи ншві(2)', 'изолированные наконечники и разъёмы': "ізольовані наконечники та роз'єми", 'открытые неизолированные штекеры': 'відкриті неізольовані штекери', 'медные наконечники тмл и гильзы гмл': 'мідні наконечники тмл і гільзи гмл', 'солнечные разъёмы mc4': "сонячні роз'єми mc4", 'коаксиальные разъёмы (bnc, tnc, f)': "коаксіальні роз'єми (bnc, tnc, f)", 'коннекторы rj (western)': 'конектори rj (western)', 'точёные контакты': 'точені контакти', 'термоусадочные соединители': "термоусадні з'єднувачі", 'миниатюрные разъёмы (molex, d-sub)': "мініатюрні роз'єми (molex, d-sub)", 'однокомпонентные': 'однокомпонентні', 'диэлектрические многокомпонентные': 'діелектричні багатокомпонентні', 'диэлектрические однокомпонентные': 'діелектричні однокомпонентні', 'чёрная (фосфатированная)': 'чорна (фосфатована)', 'черная (фосфатированная)': 'чорна (фосфатована)', 'пластиковые': 'пластикові', 'многокомпонентные': 'багатокомпонентні', 'двухкомпонентные': 'двокомпонентні', 'диэлектрические vde': 'діелектричні vde', 'диэлектрические vde, окунанием': 'діелектричні vde, занурювальні', 'черная атраментированная': 'чорна атраментована', 'хромированная': 'хромована', 'vde 1000 в': 'vde 1000 в', 'крепление страховки': 'кріплення страховки', 'для мягкой проволоки': "для м'якого дроту", 'с возвратной пружиной': 'з пружиною розкриття' };
  function sv(p) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + p + '</svg>'; }
  var IC = {
    'vde 1000 в': sv('<rect x="2" y="2" width="20" height="20" rx="4" fill="#ffd500"/><path d="M13.5 3.5 7 13h4.5l-1.5 7.5L17 10.5h-4.6z" fill="#e30613"/>'),
    'кріплення страховки': sv('<path d="M8 3.5a4.5 4.5 0 0 1 9 0v8.5a5 5 0 0 1-10 0V9" fill="none" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/><path d="M7 9h4" stroke="#e30613" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="19.5" r="2.2" fill="#e30613"/>'),
    "для м'якого дроту": sv('<path d="M2 16c3-6 6 2 9-3s5-4 7-1 3 2 4 1" fill="none" stroke="#c87533" stroke-width="2.4" stroke-linecap="round"/><path d="M15 4l5 5M20 4l-5 5" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"/>'),
    'з пружиною розкриття': sv('<path d="M4 12h2l1.5-5 3 10 3-10 3 10 1.5-5h2" fill="none" stroke="#2b2b2b" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>')
  };
  var L = '.kxf-l', A = '.kxf-a';
  var css = '' +
    '.kxf .kxf-l{max-height:none!important;overflow:visible!important}' +
    '.kxf .kxf-l>*{margin:0!important;padding:0!important;list-style:none;border:0!important}' +
    '.filter-group.kxf .kxf-l{padding:2px 16px 14px!important;box-sizing:border-box;width:100%!important}' +
    '.filter-group.kxf-ph .kxf-l{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}' +
    '.filter-group.kxf-ph .kxf-img{height:60px}' +
    '.filter-group.kxf-ph .kxf-a .filter-item__title,.filter-group.kxf-ph .kxf-a .filter-item__text{font-size:13px!important}' +
    '.kxf-ph .kxf-l{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}' +
    '.kxf-ph .kxf-a{display:flex!important;flex-direction:column;align-items:stretch;height:100%;box-sizing:border-box;border:1px solid #e2e2e2!important;border-radius:6px;padding:4px 4px 5px!important;background:#fff;text-decoration:none;transition:border-color .15s,box-shadow .15s}' +
    '.kxf-ph .kxf-a:hover{border-color:#bbb!important;box-shadow:0 1px 4px rgba(0,0,0,.08)}' +
    '.kxf-ph .kxf-a.kxf-on{border-color:#e30613!important;box-shadow:0 0 0 1px #e30613 inset}' +
    '.kxf-ph .kxf-a .checkbox,.kxf-ph .filter-item__checkbox,.kxf-chip .kxf-a .checkbox,.kxf-chip .filter-item__checkbox,.kxf-ic .kxf-a .checkbox,.kxf-ic .filter-item__checkbox{display:none!important}' +
    '.kxf-ph .kxf-img{display:block;height:52px;border-radius:4px;background-color:#fff;background-repeat:no-repeat;margin-bottom:4px}' +
    '.kxf-ph .kxf-a .label,.kxf-ph .filter-item__text{display:block!important;padding:0!important;margin:0!important;font-size:12px;line-height:1.2;text-align:center;color:#222;word-break:normal!important;overflow-wrap:break-word!important;hyphens:manual!important;min-width:0;max-width:100%}' +
    '.kxf-ph .filter-title,.kxf-ph .filter-item__title{display:inline;word-break:normal!important;overflow-wrap:break-word!important;hyphens:manual!important;font-size:12px!important}' +
    '.kxf-ph .kxf-a{min-width:0;overflow:hidden}' +
    '.kxf-ph .filter-count,.kxf-ph .filter-item__quantity{display:block;margin:1px 0 0!important;top:0!important;font-size:11px!important;line-height:1.1;color:#999}' +
    '.kxf-ph .kxf-a.kxf-on .label,.kxf-ph .kxf-a.kxf-on .filter-item__text,.kxf-ph .kxf-a.kxf-on .filter-item__title{color:#e30613}' +
    '.kxf-chip .kxf-l,.kxf-ic .kxf-l{display:flex!important;flex-wrap:wrap;gap:5px}' +
    '.kxf-chip .kxf-a{display:inline-flex!important;align-items:center;border:1px solid #d6d6d6!important;border-radius:15px;padding:3px 9px!important;background:#fff;text-decoration:none;white-space:nowrap;transition:border-color .15s,background .15s}' +
    '.kxf-chip .kxf-a:hover{border-color:#e30613!important}' +
    '.kxf-chip .kxf-a .label,.kxf-chip .filter-item__text{padding:0!important;margin:0!important;font-size:13.5px;color:#222}' +
    '.kxf-chip .kxf-a.kxf-on{background:#e30613;border-color:#e30613!important}' +
    '.kxf-chip .kxf-a.kxf-on *{color:#fff!important}' +
    '.kxf-ic .kxf-a{display:inline-flex!important;align-items:center;gap:6px;max-width:100%;box-sizing:border-box;border:1px solid #d6d6d6!important;border-radius:8px;padding:4px 10px 4px 5px!important;background:#fff;text-decoration:none;transition:border-color .15s,background .15s}' +
    '.kxf-ic .kxf-a:hover{border-color:#e30613!important}' +
    '.kxf-ic .kxf-a.kxf-on{border-color:#e30613!important;box-shadow:0 0 0 1px #e30613 inset}' +
    '.kxf-ic .kxf-a.kxf-on .filter-title,.kxf-ic .kxf-a.kxf-on .filter-item__title{color:#e30613}' +
    '.kxf-ic .kxf-a .label,.kxf-ic .filter-item__text{display:inline-flex!important;align-items:center;gap:6px;padding:0!important;margin:0!important;font-size:13.5px;line-height:1.2;color:#222}' +
    '.kxf-ic .kxf-a .label:before,.kxf-ic .kxf-a .label:after{display:none!important}' +
    '.kxf-ic .kxf-i{display:inline-flex;flex:0 0 22px;width:22px;height:22px;margin:0}' +
    '.kxf-ic .filter-count,.kxf-ic .filter-item__quantity{top:0!important;margin-left:-3px}' +
    '.kxf .kxf-a.kxf-off{opacity:.4}' +
    '.kxf-hint{font-size:12.5px;line-height:1.35;color:#8a8a8a;margin:-2px 0 8px;width:100%;flex:1 0 100%;grid-column:1/-1}' +
    '.kxf .kxf-a.kxf-off .kxf-img{filter:grayscale(1)}';
  // пояснення під назвою фільтра: як він працює
  var HINT = {
    pereriz: ['Оберіть переріз вашого проводу — покажемо інструмент, який з ним працює', 'Выберите сечение вашего провода — покажем инструмент, который с ним работает'],
    zachyst_d: ['Оберіть діаметр вашого кабелю — покажемо, що його зачистить', 'Выберите диаметр вашего кабеля — покажем, что его зачистит'],
    rizhe_drit: ['Оберіть товщину вашого дроту — покажемо все, що його переріже', 'Выберите толщину вашей проволоки — покажем всё, что её перережет'],
    rizhe_miakyi: ['Оберіть товщину вашого дроту — покажемо все, що його переріже', 'Выберите толщину вашей проволоки — покажем всё, что её перережет'],
    rizhe_kabel: ['Оберіть переріз вашого кабелю — покажемо все, що його переріже', 'Выберите сечение вашего кабеля — покажем всё, что его перережет'],
    rizhe_kabel_d: ['Оберіть діаметр вашого кабелю — покажемо все, що його переріже', 'Выберите диаметр вашего кабеля — покажем всё, что его перережет'],
    zakhvat_trub: ['Оберіть діаметр вашої труби — покажемо все, що її захопить', 'Выберите диаметр вашей трубы — покажем всё, что её захватит'],
    zakhvat_haiok: ['Оберіть розмір вашої гайки — покажемо все, що її захопить', 'Выберите размер вашей гайки — покажем всё, что её захватит'],
    d_kiltsia: ['Оберіть діаметр вашого кільця — покажемо щипці, що на нього розраховані', 'Выберите диаметр вашего кольца — покажем щипцы, рассчитанные на него']
  };
  var RUL = /^\/ru(\/|$)/.test(location.pathname);
  function key(t) { t = String(t || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’ʼ`]/g, "'"); return RU2UA[t] || t; }
  function param(sec) {
    var id = sec.getAttribute('data-filter-id'); if (FID[id]) return FID[id];
    var dn = sec.querySelector('[data-name]'); if (dn && KIND[dn.getAttribute('data-name')]) return dn.getAttribute('data-name');
    var a = sec.querySelectorAll('a[href*="/filter/"]');
    for (var i = 0; i < a.length; i++) { var m = (a[i].getAttribute('href') || '').match(/\/filter\/(.*?)\/?$/); if (!m) continue; var ps = m[1].split(';'); for (var j = 0; j < ps.length; j++) { var n = ps[j].split('=')[0]; if (KIND[n]) return n; } }
    return null;
  }
  function state(a) {
    var li = a.parentElement, cnt = a.querySelector('.filter-count, .filter-item__quantity');
    a.classList.toggle('kxf-on', a.classList.contains('__active') || (li && li.classList.contains('is-active')) || !!a.querySelector('.checkbox.__checked, .checkbox.is-checked'));
    a.classList.toggle('kxf-off', a.classList.contains('__disabled') || (li && /is-disabled|__disabled/.test(li.className)) || (cnt && cnt.textContent.trim() === '0'));
  }
  // фільтр з одним значенням, яке є у всіх товарів розділу, нічого не відбирає — ховаємо
  function total() {
    var m = (document.body.innerText.match(/(?:\s[зи]з?|из)\s+(\d+)\s+товар/) || [])[1];
    return m ? +m : 0;
  }
  function useless() {
    var N = total(); if (!N) return;
    [].forEach.call(document.querySelectorAll('.kxf'), function (sec) {
      var a = sec.querySelectorAll('.kxf-a'); if (a.length !== 1 || a[0].classList.contains('kxf-on')) { sec.style.display = ''; return; }
      var c = a[0].querySelector('.filter-count, .filter-item__quantity');
      sec.style.display = c && +c.textContent.trim() >= N ? 'none' : '';
    });
  }
  function apply() {
    var secs = document.querySelectorAll('.filter-section.j-filter-section, .filter-group[data-filter-id]');
    [].forEach.call(secs, function (sec) {
      if (sec.classList.contains('kxf')) { [].forEach.call(sec.querySelectorAll(A), state); return; }
      var p = param(sec); if (!p) return;
      if (!document.getElementById('kxf-css')) { var st = document.createElement('style'); st.id = 'kxf-css'; st.textContent = css; document.head.appendChild(st); }
      var k = KIND[p]; sec.classList.add('kxf', 'kxf-' + k);
      if (HINT[p] && !sec.querySelector('.kxf-hint')) {
        var hd = sec.querySelector('.filter-section-h, .filter-group__header'), hn = document.createElement('div');
        hn.className = 'kxf-hint'; hn.textContent = HINT[p][RUL ? 1 : 0];
        if (hd) { if (hd.classList.contains('filter-group__header')) { var bd = sec.querySelector('.filter-group__content'); if (bd) bd.insertBefore(hn, bd.firstChild); } else hd.parentNode.insertBefore(hn, hd.nextSibling); }
      }
      var ul = sec.querySelector('.filter-lv1, .filter-group__content'); if (ul) ul.classList.add('kxf-l');
      [].forEach.call(sec.querySelectorAll('a.filter-check, a.filter-item__link'), function (a) {
        a.classList.add('kxf-a'); state(a);
        var t = a.querySelector('.filter-title, .filter-item__title'); if (!t) return;
        var v = key(t.textContent);
        // м'який перенос у довгих словах (Багато-компонентні, Много-компонентные)
        if (k === 'ph' && t.firstChild && t.firstChild.nodeType === 3) t.firstChild.nodeValue = t.firstChild.nodeValue.replace(/([А-Яа-яІіЇїЄє]{3,})(компонентн)/g, '$1\u00AD$2').replace(/([А-Яа-яІіЇїЄє]{3,})(фосфат)/g, '$1\u00AD$2');
        if (k === 'ph') {
          var ph = PH[v];
          var im = document.createElement('span'); im.className = 'kxf-img';
          if (ph) { im.style.backgroundImage = 'url(' + ph[0] + ')'; im.style.backgroundSize = ph[1]; im.style.backgroundPosition = ph[2]; }
          else im.style.display = 'none';
          a.insertBefore(im, a.firstChild);
        } else if (k === 'ic' && IC[v]) {
          var s = document.createElement('span'); s.className = 'kxf-i'; s.innerHTML = IC[v]; t.parentNode.insertBefore(s, t);
        }
        if (!a.title) a.title = t.textContent.trim();
      });
    });
    useless();
  }
  // сторінка товару: накопичувальні значення («від 0,5, від 1,0 … від 3,0») показуємо стисло — «до 3,0 мм»
  var CUM = /^(Ріже|Режет|Захват)/, RNG = /^(Діаметр кільця|Диаметр кольца|Переріз проводу|Сечение провода|Зачищення кабелю|Зачистка кабеля)/;
  function feats() {
    [].forEach.call(document.querySelectorAll('.product-features__row:not(.kxf-done), .product-feature:not(.kxf-done), tr:not(.kxf-done)'), function (r) {
      var c = r.children; if (c.length < 2) return;
      var k = c[0].textContent.trim(), vc = c[c.length - 1], v = vc.textContent.trim(), parts = v.split(/,\s+/);
      if (CUM.test(k)) { vc.textContent = 'до ' + parts[parts.length - 1].replace(/^(від|от|до)\s*/, ''); }
      else if (RNG.test(k) && parts.length > 2) { var a = parts[0].replace(/\s*мм²?$/, ''), b = parts[parts.length - 1]; vc.textContent = a + '–' + b.replace(/^Ø\s*/, ''); }
      else return;
      r.classList.add('kxf-done');
    });
  }
  function go() {
    feats(); apply();
    if (!window.MutationObserver) return;
    var tm; new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { clearTimeout(tm); tm = setTimeout(function () { apply(); feats(); }, 60); return; } }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
