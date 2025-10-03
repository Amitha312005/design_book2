function openTab(tabId) {
      // Hide all tab contents
      document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
      });

      // Remove active class from all buttons
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
      });

      // Show selected tab
      document.getElementById(tabId).classList.add('active');

      // Highlight active button
      event.target.classList.add('active');
    }

  let currentIndex = 0;
  let currentGroup = "";
  const images = {
    blouseFront: [
      "https://i.pinimg.com/474x/83/9c/31/839c316932f824f57e26605bd7151c63.jpg",
      "https://cdn.shopaccino.com/nakhrali/products/462-90670199466876_m.jpg?v=603",
      "https://i.pinimg.com/564x/13/94/c4/1394c4c313938c09b3ee4148206f98bb.jpg",
      "https://cdn.shopify.com/s/files/1/0412/0002/5751/files/6_d36b10f2-a8b3-4941-82db-881b46573350_600x600.jpg?v=1698306041",
      "https://i.pinimg.com/736x/46/5f/2a/465f2ab071cb3db251792a470adc5230.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-_ywTK8FdIl0jjBhrcCICxO2PkeOJYwfxkErudhvpNzu7Z7_d2MGWzaV_I5QpuW09f2c&usqp=CAU",
      "https://assets.ajio.com/medias/sys_master/root/20240326/b6j2/6602a57305ac7d77bbda6476/-473Wx593H-467196410-navy-MODEL.jpg",
      "https://www.k4fashion.com/wp-content/uploads/2019/09/theblousepost_61691864_1291204424336758_2227355645067026677_n.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi-J3-fl6OWefWSgsAQjuRyG2RnjjLdasoAw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRCjFsAOHXYhfuzeEgsiID6JyfzeKhiF03dg&s",
      "https://i.pinimg.com/236x/30/7c/50/307c50044ded67fa2cfc1331bf8a3ed9.jpg"
    ],
    blouseBack:[      
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1cE53A8Imgga1pRFCVX8aR0HLJWWf5Zk_5w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQonAUHu3FlWRbGO0BCr7zEMM4MCWYv0_kS6A&s",
      "https://designerblouse.co/blog/wp-content/uploads/2025/05/Double-Layered-U-Neck-Design.webp",
      "https://i.pinimg.com/236x/af/52/70/af527016d439c89065acaee0b339ac47.jpg",
      "https://i.pinimg.com/236x/d6/83/16/d68316750e92674be1c68b2317194d4f.jpg",
      "https://i.pinimg.com/736x/d8/94/50/d89450a72fd6d8aa0f231484ee9ff309.jpg",
      "https://i.pinimg.com/736x/31/e1/78/31e178f59070c3c303b4c05294c4bb2a.jpg",
      "https://i.pinimg.com/736x/64/59/db/6459dbc76b840786041e2ca313cbb0cd.jpg",
      "https://i.pinimg.com/736x/c0/61/41/c061412d7538d889084c9ddc8c6fe8d5.jpg",
      "https://www.d3blouses.com/cdn/shop/products/DSC09537copy.jpg?v=1690717423&width=1946",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSekEuT73-YshEqhjKAD8bcpEwexI_VQw2lpQ&s" ,
      "https://i.pinimg.com/236x/38/8d/63/388d63d3f2154e57e49ad433957b9618.jpg" ,
      "https://i.pinimg.com/736x/ce/9e/f6/ce9ef670b41673d79817e80336101806.jpg" ,
      "https://i.pinimg.com/736x/fd/2a/0c/fd2a0c41550b120f161a3a5922f54cf7.jpg" ,
      "https://i.pinimg.com/736x/e3/de/0e/e3de0e88041d0cb2bfa8449c0288087a.jpg"
    ],
    blouseSleeves:[
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNXPI-ZEarWOgVtAioMG4mxKmdD_vDZBA8pA&s",
      "https://cdn.shopify.com/s/files/1/0341/4805/7228/files/image4_1_e1c8784a-2882-4ab0-928c-36d059195d9d.webp?v=1728302696",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWe_4EqppeF3-reLqYdDC-EuwsfChMSM_A-g&s",
      "https://aham.store/cdn/shop/files/IMG_3157_dbe99beb-0587-4527-b0f1-0dac268ec2df_1024x1024@2x.jpg?v=1704614891",
      "https://i.pinimg.com/736x/03/dc/92/03dc92c1ae56071675547b5b03c7d094.jpg",
      "https://i.pinimg.com/400x300/6f/51/74/6f5174acca09692ed72e7cb5274095e4.jpg",
      "https://i.pinimg.com/474x/20/32/54/203254d7d997a10f9d0227433ab0c0b0.jpg",
      "https://i.pinimg.com/236x/e2/3f/f9/e23ff9b4cebdd7524f7e51b29402d76f.jpg",
      "https://i.pinimg.com/736x/21/a6/f5/21a6f5ab7c349f4a7870762b142be3b6.jpg",
      "https://i.pinimg.com/474x/00/31/23/0031236a798eb073bc430b76c2ece7a6.jpg",
      "https://i.pinimg.com/236x/40/fc/8f/40fc8fc8cb63a2fcdf75891a43002a0e.jpg",
      "https://i.pinimg.com/736x/65/fc/7a/65fc7a214554cf2fd912e2d898ccac1f.jpg",
      "https://i.pinimg.com/236x/53/31/f1/5331f15a4602a55ee41c646f33315e16.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2023/4/299025570/RP/KN/KN/11594699/product-jpeg-500x500.jpg",
      "https://designerblouse.co/blog/wp-content/uploads/2024/07/printed-blouse-sleeve-designs.webp",
      "https://i.pinimg.com/236x/89/01/51/890151fc422f497ee9f8b479d2766678.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7NGDvaZGXsU65BX4wMbGJGUMk-jEfSG_oXg&s",
      "https://cdn.shopify.com/s/files/1/0412/0002/5751/files/f4d0366ff0c1c18eee72c7cbfd0bb6e4_600x600.jpg?v=1688371397",
      "https://www.adviblouses.com/cdn/shop/files/23236606.jpg?v=1737117339",
      "https://cdn.shopify.com/s/files/1/0341/4805/7228/files/image2_1_e22fbffc-bc72-4bc4-88ab-98113543e479.webp?v=1728302696",
      "https://images.herzindagi.info/her-zindagi-english/images/2024/09/19/template/image/Elegant-Cut-Sleeve-Blouse-Design-1726748483858.jpg"
    ],
    dressSleeves:[
      "https://5.imimg.com/data5/SELLER/Default/2022/1/PA/WC/AN/138667843/whatsapp-image-2022-01-29-at-6-28-00-pm-500x500.jpeg",
      "https://i.pinimg.com/236x/10/ec/84/10ec842a877a3b37e6b468652941607a.jpg",
      "https://i.pinimg.com/236x/bb/ae/de/bbaedeedcc4aadd4ee0c58d2527b0f5a.jpg",
      "https://i.pinimg.com/736x/fd/cb/f1/fdcbf125a2e70bf47f88b45dcb8c2aeb.jpg",
      "https://i.pinimg.com/236x/f9/fb/7a/f9fb7a864bd91a3c25f57dd53ca9fdd7.jpg",
      "https://i.pinimg.com/736x/5c/71/9a/5c719a12f1f1bbe3e7064fddbb639152.jpg",
      "https://i.pinimg.com/474x/26/ba/06/26ba06581193f5158a55c83aa2bd06b9.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcIV7sph9_0hXLfnQWRIdHPuA89shgjhsTscFL8cThvhjoU1_PV1rZCvDmkPB4XWsgK2Y&usqp=CAU",
      "https://i.pinimg.com/474x/90/65/89/90658930adcf27aaa9f1edd465ac89df.jpg",
      "https://i.pinimg.com/originals/16/ab/98/16ab98fcfd0e3e7e1e9be75289873da6.jpg",
      "https://i.pinimg.com/736x/2d/ab/ae/2dabae155d6bab5a3106db5a246a701d.jpg",
      "https://i.pinimg.com/736x/2d/ab/ae/2dabae155d6bab5a3106db5a246a701d.jpg",
      "https://i.pinimg.com/236x/fc/4b/27/fc4b2740f2d5c412e140e5fe7e9352ad.jpg",
      "https://i.pinimg.com/236x/95/4f/f9/954ff952905d4b401509471cd4872e33.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHlELSYhXYwUXDFnbPRHelUuPHduN8iPaHIgnxfF39wX4Rco4oY4VHPugJRRhZzCmvpfs&usqp=CAU",
      "https://i.pinimg.com/736x/b0/0b/a7/b00ba73024314e967d086bf199934c75.jpg",
      "https://i.pinimg.com/474x/72/fc/56/72fc56a253bb768727fba044b61e1d57.jpg",
      "https://i.pinimg.com/1200x/63/12/7e/63127e36b8be71c1393b8e1e19674ec6.jpg",
      "https://i.pinimg.com/236x/37/07/59/3707599ccfce77372d8125a394d61470.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsXX6UFgLdtOHl-WTJnUG69gXZKdTpmI2FYJBsofGT0LVlFe__14qXJA0xJtQPWu3mOhs&usqp=CAU",
      "https://i.pinimg.com/236x/3b/99/25/3b992568df96fa1876b4551cfb55a6a2.jpg",
      "https://blissbysiddhi.in/cdn/shop/files/50D2FA31-0BDF-41A8-A252-48AB2B916CB3.jpg?v=1691158913&width=1946",
      "https://i.pinimg.com/736x/20/d3/19/20d319bda5b07022be6b74b4de337a7f.jpg"

    ],
    dressesShort: [
      "https://i.pinimg.com/236x/8d/e6/6b/8de66b42cdb88eb24e478ea4b2aed7dd.jpg",
      "https://i.pinimg.com/236x/9a/dd/4c/9add4c9aa0c80d4943a6f0ca637b2b61.jpg",
      "https://i.pinimg.com/236x/27/ec/0b/27ec0bcfce812202a7fe7c2a9cd21274.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2023/3/293795977/CP/YG/YO/185800390/navy-blue-printed-white-gown-500x500.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPBUi8i2eqVX9kkLyPhZxwwcDmCCg_DAIRjTCZ1n-71_91XP5NquFHAXkjVHfMCPYWesw&usqp=CAU",
      "https://i.pinimg.com/236x/61/1d/27/611d27b0f7d1d845ce5905e066fc8d91.jpg",
      "https://image.cdn.shpy.in/346979/SKU-7733_0-1725685663847.jpg?width=600&format=webp",
      "https://pinkcloset.in/cdn/shop/files/2-03-min_13182f9e-704b-4ed9-8ac2-75e8d40821d3.jpg?v=1710314773",
      "https://data.bhawanitextile.com/images/product/2022/07/x-lady-cares-designer-faux-georgette-dress-2022-07-02_17_00_21.jpeg",
      "https://i.pinimg.com/736x/ea/79/30/ea7930f514550c4bc4f0d6fad56502f4.jpg",
      "https://i.pinimg.com/736x/6e/24/c9/6e24c93a61be6e8904ec051f4f15a5eb.jpg",
      "https://i.pinimg.com/236x/00/ee/45/00ee4582fa8f3696de91d589fd30283e.jpg",
      "https://m.media-amazon.com/images/I/71I9GmUbjOL._UY1000_.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8Qs91J3gOLiymbO6oDDaWcWco2ZS40Gaqgaj6oKk1ZY0y_GJKmFuADhvtRTK8jj-4WlQ&usqp=CAU",
      "https://i.pinimg.com/736x/62/40/56/62405640fbf6ebf46b7d75230f62099d.jpg"
    ],
    dressesFull: [
      "https://images.meesho.com/images/products/394792035/xnjen_512.jpg",
      "https://i.pinimg.com/736x/10/6d/d4/106dd4ca017d4499dfa41a96ad25b246.jpg",
      "https://i.pinimg.com/736x/56/c2/c6/56c2c61cc221721f073f3a41c18e2ff1.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2024/1/376330853/KY/PQ/WF/209322397/ladies-long-frock-500x500.jpg",
      "https://i.pinimg.com/236x/b8/49/af/b849af190f95ade35537f8028eca6d85.jpg",
      "https://i.pinimg.com/736x/1b/c3/ce/1bc3ce5b2e64917deaffc9b7d4a05d63.jpg",
      "https://pinkcloset.in/cdn/shop/files/Boysnberry-Georgette_Frock_04-min.jpg?v=1704603788",
      "https://clothsvilla.com/cdn/shop/files/premium-pure-soft-gold-crush-silk-gown-with-organza-dupatta-fully-stitched_7_500x500.jpg?v=1744960586",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQtEzEfcydFu3Y29jT86FhUyf4iAenKmzOVg&s",
      "https://i.pinimg.com/736x/78/d2/66/78d266a1ff9fee98e44c0d419d6436aa.jpg",
      "https://i.pinimg.com/736x/71/f8/de/71f8defe349eb30cb1bde836f8dc02cd.jpg"
    ],
    cropTops: [
      "https://i.pinimg.com/236x/56/c5/78/56c578390bd6c0f7acae4568b62ae756.jpg",
      "https://i.pinimg.com/474x/d0/a9/cc/d0a9cc89be09618dae39688ccfce8a88.jpg",
      "https://i.pinimg.com/474x/2b/69/87/2b69871f46161d70f6d905092e67daf7.jpg",
      "https://www.bullionknot.com/cdn/shop/files/lavender_1.jpg",
      "https://i.pinimg.com/736x/4f/18/21/4f18219af244f767f6ebac82057884b1.jpg",
      "https://i.pinimg.com/originals/ab/47/e9/ab47e9d01cb97e0d341f3a4bba3b0b8f.png",
      "https://i.pinimg.com/originals/09/24/9b/09249b897274d0b110eebc0046150fee.jpg",
      "https://assets0.mirraw.com/images/10704829/IMG_9910_large_m.jpg",
      "https://i.pinimg.com/564x/c8/8f/26/c88f26c2cf19493ddeab2dc68d437c0f.jpg",
      "https://i.pinimg.com/736x/aa/e3/27/aae327fc272f745c44b20c95ee211ec8.jpg",
      "https://i.pinimg.com/736x/18/8a/5a/188a5a8a1591685c9995d1a0b88adffc.jpg",
      "https://i.pinimg.com/236x/5f/f3/fa/5ff3fa700eba3070c59c674d66f4ec79.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2024/7/432041018/PB/MH/TS/29603120/whatsapp-image-2024-07-03-at-5-23-46-pm-500x500.jpeg",
      "https://blog.g3fashion.com/wp-content/uploads/2021/08/2.jpg"
    ],
    cutTops:[
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzPMc0MvUNEoX1bhBimiNPyLhZSuvcWSttz6xIiyDrYw201MUAWcYw15UaxOvBuF13Ufg&usqp=CAU",
      "https://www.fabfunda.com/blog/wp-content/uploads/2024/11/Scallop-Neck-Pattern-630x840.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzhxGg6k2zPaNQpDueG5Mg49jFzRwdkoqxXKVtOdOGLd3W1YTWMflW8Cb-wn3xmg7B0rE&usqp=CAU",
      "https://storage.googleapis.com/shy-pub/346979/SKU-3332_0-1716642179323.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1RjjoKG7xyRhGhB-ajmoynFe6ByHDhN1MgXGsknTqShxOdEk5wSX6oavE3cdDrhHIxLg&usqp=CAU",
      "https://www.fabfunda.com/blog/wp-content/uploads/2024/11/Half-Square-Half-V-Neck-Pattern-630x840.jpg",
      "https://i.pinimg.com/236x/ff/0d/49/ff0d499e08f7b8ef67ba0e1213d3d38a.jpg",
      "https://i.pinimg.com/236x/16/9d/ab/169dab0697e736fb2e15f9f75448590c.jpg",
      "https://i.pinimg.com/236x/86/dc/50/86dc50bca85ef05640ab0a18915810c0.jpg",
      "https://i.pinimg.com/236x/5a/3b/7d/5a3b7de4f2d88c1ad7ac4fcdb5ceb7ae.jpg",
      "https://i.pinimg.com/170x/4a/f4/50/4af450314fcfa2756327ea373a76c59d.jpg",
      "https://i.pinimg.com/originals/1f/0b/d1/1f0bd16b06b9679afcf0f733c3cb65fc.jpg",
      "https://i.pinimg.com/1200x/66/c0/23/66c023ac54be22334900e44802704314.jpg",
      "https://i.pinimg.com/236x/63/92/5c/63925ce73b7fbe04707d68181b30847b.jpg",
      "https://i.pinimg.com/236x/46/da/17/46da17ce56b741dfd766b61bfb6b9ba8.jpg",
      "https://i.pinimg.com/236x/6f/9e/94/6f9e943de90d1353dc5ea39011122ee6.jpg",
      "https://i.pinimg.com/originals/16/ab/98/16ab98fcfd0e3e7e1e9be75289873da6.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXJRdtMENog-ergmgg3Y92m2-L-KTuY2zy0Kx5N0RfU1axuFC9252KOqtBruzcfcfUFjc&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ_hgtLznvZysbLlNGfQHtPbZJDNwLaEUyonBlvvs3jmoTDaGwmKtCRE9za6VSjPmhdzw&usqp=CAU",
      "https://i.pinimg.com/236x/f7/fd/1b/f7fd1bd97671624ea537a187f6936670.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSXvMhrBm54ITiEkV_n43FyalFFeVx3LsL9Nw9u1d3KMIpZBoqSBX5CFh2BSqkO3dvIBk&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjQDLVNyOTPtwxYeZJCkGvQf2VnnJNp98Yectl3pN1LXV3lHcMZ6wrG_8M7iYq1FgHhuA&usqp=CAU",
      "https://5.imimg.com/data5/SELLER/Default/2024/12/471735235/SV/XY/OI/236478286/full-sleeve-ladies-printed-short-kurti-500x500.jpg",
      "https://i.pinimg.com/1200x/4f/ca/4d/4fca4d51a301b7dfcabc35b000918448.jpg"
    ],
  };

  function openImage(index, group) {
    currentIndex = index;
    currentGroup = group;
    document.getElementById("imgModal").style.display = "block";
    document.getElementById("modalImg").src = images[group][index];
  }

  function closeImage() {
    document.getElementById("imgModal").style.display = "none";
  }

  function changeImage(step) {
    currentIndex += step;
    if (currentIndex < 0) {
      currentIndex = images[currentGroup].length - 1;
    } else if (currentIndex >= images[currentGroup].length) {
      currentIndex = 0;
    }
    document.getElementById("modalImg").src = images[currentGroup][currentIndex];
  }