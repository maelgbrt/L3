const country_sales = [
  {
    $addFields: {
      ca_brut: { $multiply: ["$UnitPrice", "$Quantity"] },
      taux_remise: { $divide: ["$discount", 100] }
    }
  },
  {
    $addFields: {
      montant_remise: { $multiply: ["$ca_brut", "$taux_remise"] },
      ca_net: {
        $multiply: [
          "$ca_brut",
          { $subtract: [1, "$taux_remise"] }
        ]
      }
    }
  },
  {
    $group: {
      _id: "$ShipCountry",
      ca_brut_total: { $sum: "$ca_brut" },
      remise_totale: { $sum: "$montant_remise" },
      ca_net_total: { $sum: "$ca_net" }
    }
  }
];



const supplier_sales = [
    {
        $lookup : {
            from : "products",
            localField: "ProductID",
            foreignField : "productID",
            as : "products_infos"
        }
    },{
        $lookup : {
            from : "suppliers",
            localField : "products_infos.supplierID",
            foreignField : "SupplierID",
            as : "suppliers_infos"
        }
    },

    {$unwind : "$products_infos"},
    {$unwind : "$suppliers_infos"},

    {
        $group : {
            _id : "$suppliers_infos.CompanyName",
            ca : { $sum : {
                $multiply : ["$Quantity" , "$UnitPrice"]                
            }}
        }
    }
];



const product_sales = [
    {
        $lookup : {
            from : "products",
            localField: "ProductID",
            foreignField : "productID",
            as : "products_infos"
        }
    },
    {$unwind : "$products_infos"},

    {
        $group : {
            _id : "$products_infos.productName",
            ca : { $sum : {
                $multiply : ["$Quantity" , "$UnitPrice"]                
            }}
        }
    }
];








module.exports = { country_sales, supplier_sales, product_sales};