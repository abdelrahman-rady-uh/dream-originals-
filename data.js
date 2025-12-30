const products = [
  { code: "P001", name: "Primark Reindeer Top", totalCostEGP: 896.46, sellingPriceEGP: 1140, profitEGP: 228.5, yourShareEGP: 114.25, partnerShareEGP: 114.25, size: "Xlarge", color: "White" },
  { code: "P002", name: "Primark Reindeer Pants", totalCostEGP: 1206.46, sellingPriceEGP: 1510, profitEGP: 303.5, yourShareEGP: 151.75, partnerShareEGP: 151.75, size: "Xlarge", color: "White" },

  { code: "P003", name: "Primark Bunny Top", totalCostEGP: 958.46, sellingPriceEGP: 1200, profitEGP: 241.5, yourShareEGP: 120.75, partnerShareEGP: 120.75, size: "Large", color: "Grey" },
  { code: "P004", name: "Primark Bunny Top", totalCostEGP: 958.46, sellingPriceEGP: 1200, profitEGP: 241.5, yourShareEGP: 120.75, partnerShareEGP: 120.75, size: "Xlarge", color: "Grey" },

  { code: "P005", name: "Primark Bunny Pants", totalCostEGP: 1082.46, sellingPriceEGP: 1350, profitEGP: 272.5, yourShareEGP: 136.25, partnerShareEGP: 136.25, size: "Large", color: "Grey" },
  { code: "P006", name: "Primark Bunny Pants", totalCostEGP: 1082.46, sellingPriceEGP: 1350, profitEGP: 272.5, yourShareEGP: 136.25, partnerShareEGP: 136.25, size: "Xlarge", color: "Grey" },

  { code: "P007", name: "Primark Teddy Bear", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Medium", color: "Offwhite" },
  { code: "P008", name: "Primark Teddy Bear", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Xlarge", color: "Offwhite" },

  { code: "P009", name: "Primark Sweet Dreams", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Small", color: "Pink" },
  { code: "P010", name: "Primark Sweet Dreams", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Medium", color: "Pink" },

  { code: "P011", name: "Primark Grey Polyester", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Large", color: "Grey" },
  { code: "P012", name: "Primark Bow", totalCostEGP: 834.46, sellingPriceEGP: 1055, profitEGP: 210.5, yourShareEGP: 105.25, partnerShareEGP: 105.25, size: "Xlarge", color: "Blue" },

  { code: "P013", name: "Amazon Wavy Talk", totalCostEGP: 2584.2, sellingPriceEGP: 3059, profitEGP: 475.8, yourShareEGP: 237.9, partnerShareEGP: 237.9, size: "None", color: "Pink" },
  { code: "P014", name: "Cider Neck Tee", totalCostEGP: 751.2, sellingPriceEGP: 990, profitEGP: 238.8, yourShareEGP: 119.4, partnerShareEGP: 119.4, size: "Medium", color: "Black" },
  { code: "P015", name: "Primark Neck Jumper", totalCostEGP: 1398.2, sellingPriceEGP: 2080, profitEGP: 681.8, yourShareEGP: 340.9, partnerShareEGP: 340.9, size: "Medium", color: "Grey" },
  { code: "P016", name: "Primark Cardigan", totalCostEGP: 1049.2, sellingPriceEGP: 1200, profitEGP: 150.8, yourShareEGP: 75.4, partnerShareEGP: 75.4, size: "Medium", color: "Navy" },

  { code: "P017", name: "Primark Stitch", totalCostEGP: 1454.46, sellingPriceEGP: 1820, profitEGP: 365.5, yourShareEGP: 182.75, partnerShareEGP: 182.75, size: "Medium", color: "Blue" },
  { code: "P018", name: "Calvin Klein Sweater", totalCostEGP: 5121.25, sellingPriceEGP: 6200, profitEGP: 1077.9, yourShareEGP: 539, partnerShareEGP: 539, size: "Large", color: "Offwhite" },
  { code: "P019", name: "Adidas Slides", totalCostEGP: 2542.25, sellingPriceEGP: 3900, profitEGP: 1357.75, yourShareEGP: 678.9, partnerShareEGP: 678.9, size: "10", color: "White" }
,
  { code: "P020", name: "Cider Satin Skirt", totalCostEGP: 1294.2, sellingPriceEGP: null, profitEGP: null, yourShareEGP: null, partnerShareEGP: null, size: "Medium", color: "Offwhite" },
  { code: "P021", name: "Cider Leopard Blanket", totalCostEGP: 1687.2, sellingPriceEGP: null, profitEGP: null, yourShareEGP: null, partnerShareEGP: null, size: "None", color: "Pink" },
  { code: "P022", name: "Cider V Neck Shirt", totalCostEGP: 681.2, sellingPriceEGP: null, profitEGP: null, yourShareEGP: null, partnerShareEGP: null, size: "Large", color: "Wine" },
  { code: "P023", name: "Cider Long Sleeve Top", totalCostEGP: 1527.2, sellingPriceEGP: null, profitEGP: null, yourShareEGP: null, partnerShareEGP: null, size: "Large", color: "Brown" },
  { code: "P024", name: "Cider Knitted Crop Top", totalCostEGP: 1407.2, sellingPriceEGP: null, profitEGP: null, yourShareEGP: null, partnerShareEGP: null, size: "Medium", color: "Red" },

  { code: "P025", name: "Cider Zipper Sweater", totalCostEGP: 1458.25, sellingPriceEGP: 1515, profitEGP: 56.75, yourShareEGP: 28.4, partnerShareEGP: 28.4, size: "Medium", color: "White" },
  { code: "P026", name: "Polo Poplin Shirt", totalCostEGP: 3375.25, sellingPriceEGP: 3850, profitEGP: 474.75, yourShareEGP: 237.4, partnerShareEGP: 237.4, size: "Medium", color: "Blue" },
  { code: "P027", name: "Nyx Blusher", totalCostEGP: 581.25, sellingPriceEGP: 760, profitEGP: 178.75, yourShareEGP: 89.4, partnerShareEGP: 89.4, size: "1", color: "Pink" },
  { code: "P028", name: "Maybelline Lip Liner", totalCostEGP: 445.25, sellingPriceEGP: 560, profitEGP: 114.75, yourShareEGP: 57.4, partnerShareEGP: 57.4, size: "", color: "Burgundy" },
  { code: "P029", name: "Revolution Light Face", totalCostEGP: 350, sellingPriceEGP: 350, profitEGP: 0, yourShareEGP: 0, partnerShareEGP: 0, size: "", color: "Medium" },
  { code: "P030", name: "Revolution Liquid Blush", totalCostEGP: 384.25, sellingPriceEGP: 400, profitEGP: 15.75, yourShareEGP: 7.9, partnerShareEGP: 7.9, size: "", color: "Caramel Cooler" },
  { code: "P031", name: "Revolution Base Face", totalCostEGP: 808.25, sellingPriceEGP: 811, profitEGP: 2.75, yourShareEGP: 1.4, partnerShareEGP: 1.4, size: "", color: "Light" },

  { code: "P032", name: "Primark Bow Borg Jacket", totalCostEGP: 1164.25, sellingPriceEGP: 1450, profitEGP: 285.75, yourShareEGP: 142.9, partnerShareEGP: 142.9, size: "3-4Y", color: "" },
  { code: "P033", name: "Primark Sleepsuit Set", totalCostEGP: 811.25, sellingPriceEGP: 1100, profitEGP: 288.75, yourShareEGP: 144.4, partnerShareEGP: 144.4, size: "0-3M", color: "" },
  { code: "P034", name: "Primark Ruffles Dress Kids", totalCostEGP: 620.25, sellingPriceEGP: 960, profitEGP: 339.75, yourShareEGP: 169.9, partnerShareEGP: 169.9, size: "3-6M", color: "" },

  { code: "P035", name: "Primark JTJL LS Pyjama", totalCostEGP: 785.2, sellingPriceEGP: 990, profitEGP: 204.8, yourShareEGP: 102.4, partnerShareEGP: 102.4, size: "", color: "" },
  { code: "P036", name: "Primark Wicked ST BF Pyjama", totalCostEGP: 1880.2, sellingPriceEGP: 2200, profitEGP: 319.8, yourShareEGP: 159.9, partnerShareEGP: 159.9, size: "Large", color: "" },
  { code: "P037", name: "Primark Soft Rib ZT Pink", totalCostEGP: 1226.2, sellingPriceEGP: 1400, profitEGP: 173.8, yourShareEGP: 86.9, partnerShareEGP: 86.9, size: "", color: "" },
  { code: "P038", name: "Primark Jersey BF Pyjama", totalCostEGP: 1378.2, sellingPriceEGP: 1600, profitEGP: 221.8, yourShareEGP: 110.9, partnerShareEGP: 110.9, size: "", color: "" },
  { code: "P039", name: "Primark BTWing SS Cardigan", totalCostEGP: 1335.2, sellingPriceEGP: 1670, profitEGP: 334.8, yourShareEGP: 167.4, partnerShareEGP: 167.4, size: "", color: "" },
  { code: "P040", name: "Primark Sculpted Co Tank", totalCostEGP: 1061.2, sellingPriceEGP: 1330, profitEGP: 268.2, yourShareEGP: 134.1, partnerShareEGP: 134.1, size: "", color: "" },
  { code: "P041", name: "Primark Boucle Waistcoat", totalCostEGP: 1086.2, sellingPriceEGP: 1360, profitEGP: 273.8, yourShareEGP: 136.9, partnerShareEGP: 136.9, size: "", color: "" },
  { code: "P042", name: "Primark Zoe Vee Cardigan", totalCostEGP: 907.2, sellingPriceEGP: 1135, profitEGP: 227.8, yourShareEGP: 113.9, partnerShareEGP: 113.9, size: "", color: "" },
  { code: "P043", name: "Primark R OS Knitted Trian", totalCostEGP: 507.2, sellingPriceEGP: 635, profitEGP: 127.8, yourShareEGP: 63.9, partnerShareEGP: 63.9, size: "Medium", color: "" },
  { code: "P044", name: "Primark Popper Borg", totalCostEGP: 1658.2, sellingPriceEGP: 2075, profitEGP: 416.8, yourShareEGP: 208.4, partnerShareEGP: 208.4, size: "", color: "" },
  { code: "P045", name: "Primark GX Stitch Scrunchie", totalCostEGP: 780.2, sellingPriceEGP: 980, profitEGP: 199.8, yourShareEGP: 99.9, partnerShareEGP: 99.9, size: "Medium", color: "" },
  { code: "P046", name: "Primark Soft Rib Scoop Tee", totalCostEGP: 669.2, sellingPriceEGP: 840, profitEGP: 170.8, yourShareEGP: 85.4, partnerShareEGP: 85.4, size: "", color: "" },
  { code: "P047", name: "Primark BTWing White Cardigan", totalCostEGP: 1340.2, sellingPriceEGP: 1680, profitEGP: 339.8, yourShareEGP: 169.9, partnerShareEGP: 169.9, size: "", color: "" }
];
