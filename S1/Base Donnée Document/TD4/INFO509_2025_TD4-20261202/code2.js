db.orders.aggregate(
    {
        $group : {
            _id : "$OrderID",
            ProductID : { $push : "$ProductID"}
    },
}
)



db.orders.mapReduce(
    function(){
        emit(this.CustomerID,this.Quantity)
    },
    function(key,values){
        return Array.sum(values);
    },
    {
        query: {
            ShipCountry : "France",
        },
        out : 
            "curstomer_data"
    }
)

db.curstomer_data.find().sort({value : -1})


db.orders.aggregate(
    {
        $match : {
            ShipCountry : "France"
        }
    },
    {
        $group : {
            _id : "$CustomerID",
            nb_commande : {$sum : 1}
        }
    },
    {
        $sort : { nb_commande : -1}
    }
)


db.orders.aggregate([
  {
    $match: { ShipCountry: "France" }
  },
  {
    $group: {
      _id: "$CustomerID",
      distinctOrders: { $addToSet: "$OrderID" },
      lineCount: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 1,
      nbCommandes: { $size: "$distinctOrders" },
      lineCount: 1
    }
  },
  {
    $sort: { nbCommandes: -1 }
  }
]);



db.orders.aggregate(
    {
        $group : {
            _id :  "$ShipCountry",
            nb_commande : { $addToSet : "$OrderID"}}
        },{
            $project : {
                nbCommandes : {$size : "$nb_commande"}
            }
        },
    {
        $sort : { nbCommandes : -1}
    }
)

    db.orders.mapReduce(
        function(){
                emit(this.ShipCountry,1)
         
        },
        function(key,values){
            return Array.sum(values)
        },
        {
            out : {inline : 1}
        }
    );