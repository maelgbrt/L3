var mapOrder_orderdetail = function() {
   const keyToEmit = {
    OrderID: this.OrderID,
    CustomerID: this.CustomerID,
    EmployeeID: this.EmployeeID,
    OrderDate: this.OrderDate
   };
   const DetailToEmit = {
    ProductID: this.ProductID,
    UnitPrice: this.UnitPrice,
    Quantity: this.Quantity,
    Discount: this.Discount
   };
   emit(keyToEmit,DetailToEmit);
};


var reduceOrder_orderdetail = function(ProduitKey, Commandes) {
    if( Array.isArray(Commandes))
        return Commandes;
    else
        return [Commandes];
};
db.orders.mapReduce(
   mapOrder_orderdetail,
   reduceOrder_orderdetail,
   { out: "order_orderdetail" }
)



db.orders.aggregate(
    [
        {
            $group : {
                "_id": {
                    OrderID: "$OrderID",
                    CustomerID: "$CustomerID",
                    EmployeeID: "$EmployeeID",
                    OrderDate: "$OrderDate"
                },
                "value": {
                    "$push": {
                        ProductID: "$ProductID",
                        UnitPrice: "$UnitPrice",
                        Quantity: "$Quantity",
                        Discount: "$Discount"
                    }
                }
            }
        },
        { $out: "order_orderdetail" }
    ]
)




var mapFunc = function () {
  emit(this.OrderID, this.UnitPrice * this.Quantity);
};

var reduceFunc = function (key, values) {
  var sum = 0;
  values.forEach(elmt =>
    sum += elmt);
  return sum;
};

db.ma_collection.mapReduce(
  mapFunc,
  reduceFunc,
  { out: "resultat_q2" }
);



// db.products.aggregate(
//     [
//         {
//             $group: {
//                 "_id" : "$"

db.order_orderdetail.aggregate([
  {
    $unwind: "$value"
  },
  {
    $lookup: {
      from: "products",
      localField: "value.ProductID",
      foreignField: "productID",
      as: "matchedProduct"
    }
  },
  {
    $unwind: "$matchedProduct"
  },
  {
    $group: {
      _id: "$_id.OrderID",
      Products: {
        $push: {
          ProductName: "$matchedProduct.productName",
          SupplierID: "$matchedProduct.supplierID",
          QuantityPerUnit: "$matchedProduct.quantityPerUnit"
        }
      }
    }
  }
]);

// db.products.aggregate(
//     [
//         {
//             $group: {
//                 "_id" : "$"
//             }
//         }
//     ]
// )



