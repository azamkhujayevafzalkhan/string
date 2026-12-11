// // 1. Unli harflarni sanash
// let ism = "Abdulloh Buxoriy";
// let unlilar = "aeiou";
// let soni = 0;
// for (let i = 0; i < ism.length; i++) {
//   if (unlilar.includes(ism[i].toLowerCase())) {
//     soni++;
//   }
// }
// console.log("1) Unli harflar soni: " + soni);
// // 2. Bo'sh joylarni tozalash va katta harfga o'tkazish
// let str2 = "  salom dunyo  ";
// console.log("2) " + str2.trim().toUpperCase());
// // 3. "a" harfi necha marta uchrashi
// let matn3 = "JavaScript dasturlash tili";
// let aSoni = 0;
// for (let i = 0; i < matn3.length; i++) {
//   if (matn3.charAt(i) === "a") {
//     aSoni++;
//   }
// }
// console.log("3) a harfi: " + aSoni + " marta");
// // 4. Boshlanishi va tugashini tekshirish
// let manzil = "https://najottalim.uz";
// if (manzil.startsWith("https://") && manzil.endsWith(".uz")) {
//   console.log("4) Xavfsiz uz sayt");
// } else {
//   console.log("4) Boshqa manzil");
// }
// // 5. So'zni almashtirish va qismini kesib olish
// let matn5 = "Men Python organaman";
// let yangi = matn5.replace("Python", "JavaScript");
// let boshi = yangi.indexOf("JavaScript");
// let kesilgan = yangi.slice(boshi, boshi + "JavaScript".length);
// console.log("5) " + yangi);
// console.log("5) " + kesilgan);
// // 6. Har bir belgini indeksi bilan chiqarish
// let matn6 = "JS";
// for (let i = 0; i < matn6.length; i++) {
//   console.log("6) " + i + ": " + matn6.charAt(i));
// }
// // 7. Birinchi va oxirgi indeks
// let matn7 = "assalom alaykum ustoz";
// let birinchi = matn7.indexOf("a");
// let oxirgi = matn7.lastIndexOf("a");
// console.log("7) Birinchi: " + birinchi + ", oxirgi: " + oxirgi);
// console.log("7) Yig'indisi: " + (birinchi + oxirgi));
// // 8. Takrorlash va birlashtirish
// let natija8 = "Ha! ".repeat(3).concat("Ketdik!");
// console.log("8) " + natija8);
// // 9. Bo'sh joysiz yangi matn
// let matn9 = "Salom bolalar";
// let yangiMatn = "";
// for (let i = 0; i < matn9.length; i++) {
//   if (matn9[i] !== " ") {
//     yangiMatn += matn9[i];
//   }
// }
// console.log("9) " + yangiMatn);
// // 10. Mantiqiy qiymatni matnga o'tkazish
// let kirishRuxsati = false;
// let matn10 = kirishRuxsati.toString();
// if (matn10.length > 5) {
//   console.log("10) " + matn10 + " - 5 tadan katta");
// } else if (matn10.length < 5) {
//   console.log("10) " + matn10 + " - 5 tadan kichik");
// } else {
//   console.log("10) " + matn10 + " - uzunligi aynan 5 ta");
// }
