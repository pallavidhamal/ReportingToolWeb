var poid="";
var pStatus="";
var userrole=localStorage.getItem('role');


$(document).ready(function () {
	
	
	poid=getUrlParameter("PoId");
	//alert("poid"+poid);
	
  var optionsData = "";
   $.ajax({
		    type: 'GET',
		    url: server_url + 'purchase/getById/'+poid,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log("vendors",response);
		      
		      
		      $("#Vendor").val(response.payload.vendor);
			  $("#Shipto").val(response.payload.location);
			  
		      $("#purchaseDate").val(response.payload.poDate);
		      $("#poNo").val(response.payload.poNo);
		      $("#subTotal").val(response.payload.subTotal);
		      $("#Discount").val(response.payload.discount);
		      $("#Total").val(response.payload.totAmount);
		      $("#Remark").val(response.payload.remark);
			  $("#Terms").val(response.payload.terms);

			  
			  pStatus=response.payload.status;
			  console.log("pStatus",pStatus);
			  
			  console.log("user role ", localStorage.getItem('role'));

			  
			  if((pStatus=="SendForApproval")&&(userrole=="AP"))
			  {
				console.log("pStatus in iff");
				$("#poApproveBtn").show();
			  }else
			  {
				$("#poApproveBtn").hide();
			  }
			  
			  
			  
			  if(pStatus=="Draft")
			  {
				$("#poSendApprove").show();
			  }
			  else
			  {
				$("#poSendApprove").hide();
			  }
			  
			  
			  
		      for ( i = 0; i < response.payload.purchaseProductList.length; ++i ) {
				
				
				 var newRow = $("<tr>");
				 var amt=response.payload.purchaseProductList[i].amount;
				 var rawmaterial=response.payload.purchaseProductList[i].rawmaterial;
				 var rate=response.payload.purchaseProductList[i].rate;
				// var cat=response.payload.purchaseProductList[i].category;
				 var qty=response.payload.purchaseProductList[i].qty;
				 var isdelete=response.payload.purchaseProductList[i].isdeleted;
				 var recid=response.payload.purchaseProductList[i].id;
				 
				 if(isdelete=="N")
				 {
				 
				 
      var cols = "";

      // Table columns
    
      
      
    //  cols += `<td>  <label class="form-label" >` + cat +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + rawmaterial +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + qty +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + rate +        `</label>  </td>`;
      cols += `<td>  <label class="form-label" >` + amt +        `</label>  </td>`;
     
    
      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
				}
				
		    	 // $('#Vendor').append(`<option value="${response.payload[i].vendorID}">${response.payload[i].vendorFirstName}</option>`);
		      }
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
  

  //-------------------------------------------
  $(function () {
    // Start counting from the thiRD row
    var counter = 2;

    $("#addMore").on("click", function (event) {
      event.preventDefault();

      var newRow = $("<tr>");
      var cols = "";

      // Table columns
    /*  cols += '<th scrope="row">' + counter + "</th>";*/
      cols +=
        `<td><select name="titles" id="productCategory" class="form-input demo productCategory form-control" >
          <option value="">Select</option>` +
        optionsData +
        `</select></td>`;
        cols +=
        `<td><select name="titles" id="product" class="form-input demo product form-control" >
          <option value="">Select</option> </select></td>`;
     
      cols += `<td><input class="qty form-control  rounded-0 " type="text"  id="qty" ></td>`;
      cols += `<td><input class="form-control rounded-0 rate" type="text" id="rate" ></td>`;
      cols += `<td><input class="form-control rounded-0 amount" type="text " id="amount" ></td>`;
     

      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
      

      // Increase counter after each row insertion
      counter++;
      // Remove row when delete btn is clicked
      $("table").on("click", "#deleteRow", function (event) {
        $(this).closest("tr").remove();
        counter -= 1;
      });
    });

    //-------------
  });
  
   
 $("#backBtn").click(function (e) {

   window.location.href = contextPath+"listPurchase";
  
  });
  //-------------------------- SUBMIT BUTTON
  $("#submitBtn").click(function (e) {
	
    e.preventDefault();
   //  alert("in submit SECTION");
    var array = [];

    var headers = [
      "productCategory",
      "product",
      "quantity",
      "rate",
      "amount",
    
    ];
    var cnt = 0;
    $("#purchaseProducts tr")
      .has("td")
      .each(function () {
        var arrayItem = {};
        $("td", $(this)).each(function (index, item) {
          if (index == "0" || index == "1") {
            if (index == "0") {
				
				 console.log("index0---", index);

              arrayItem[headers[index]] = $(item).find("option:selected").val();
            } else if (index == "1") {
								 console.log("index11---", index);

              arrayItem[headers[index]] = $(item).find("option:selected").val();
              console.log("TAX vAL", $(item).find("option:selected").val());
              //NotAllowedNullVal1($(item).find("option:selected").text() , "service01 name" , "#error_block")
            }
          } else {
							 console.log("indexn---", index);

            arrayItem[headers[index]] = $(item).find("input").val(); //index = 0-8
          }
          //  console.log("TD =" + arrayItem[headers[index]]);
        });
        array.push(arrayItem);
       // console.log("array", array.push(arrayItem));
        cnt++;
      });

    //alert(JSON.stringify(array));
    console.log("stringify", JSON.stringify(array));
    console.log("stringify", array);
   if (NotAllowedNullVal($("#Vendor"), "Vendor field", "#error_block"))
      if (NotAllowedNullVal($("#purchaseDate"), "PO Date", "#error_block"))
		
		if (NotAllowedNullVal($("#poNo"), "PO Number ", "#error_block"))
       
        if (ValidateNotNull(".productCategory", "productCategory"))
                if (ValidateNotNull(".product", "product"))

          if (ValidateQty())
            if (numVal(".qty", "Quantity"))
              if (ValidateRate())
                if (numVal(".rate", "Rate"))
                  if (ValidateNotNull(".tax", "Tax")) {
                    var add_form_data = {
                      poNo: $("#poNo").val(),
                      poDate: $("#purchaseDate").val() !== "" ? $("#purchaseDate").val() : null,
                      vendorID: $("#Vendor").val() !== "" ? $("#Vendor").val() : null,
                      subTotal: $("#subTotal").val() !== "" ? $("#subTotal").val() : null,
                      discounts : $("#Discount").val() !== "" ? $("#Discount").val() : null,
                      totalAmount: $("#Total").val() !== "" ? $("#Total").val() : null,
                      remarks: $("#Remark").val() !== "" ? $("#Remark").val() : null,
                      purchaseProductIncomingDtos: array,
                    };
                    console.log("add_form_data", add_form_data);
                    $.post({
                      url:
                        server_url +
                        `purchase/addPurchaseAndProductData`,
                      contentType: "application/json",
                      headers: authHeader,
                      //  data: JSON.stringify(add_form_data),
                      data: JSON.stringify(add_form_data),
                      success: function (response) {
                        console.log("post customer service data", response);

                        //console.log(response);
                        if (response.status == "OK") {
                          window.location.href = contextPath+"listPurchase";
							//var invID = response.payload;
						//	 alert(invID);
					
                          
                        }

                      },
                      error: function (error) {
                        console.log(error);
                        ajaxerrormsg(error);
                      },
                    });
                 }

  });


  // --------------------------


  //-------------------------


  function getProductCategory() {
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `category/get`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {

        for (i = 0; i < response.payload.length; ++i) {
          $(".productCategory").append(
            `<option value="${response.payload[i].id}">${response.payload[i].name}</option>`
          );
          optionsData =   optionsData + `<option value="${response.payload[i].id}">	${response.payload[i].name}</option>`;
          // console.log("serviceName optionsData", optionsData);
        }

        //console.log("service dropdown");
        //  console.log("re", response);
      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  }
  
  
  function getProductByCategory(currentRow,categoryId) {
	
	//alert("ii");
    //service get api
    currentRow.find("td:eq(1) select").empty();//
    currentRow.find("td:eq(1) select").val("94");//
    
    $.ajax({
      type: "GET",
      url: server_url + `category/get/${categoryId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        //row append
		console.log("cat products",response.payload.categoryProductResponseDto);

        for (i = 0; i < response.payload.categoryProductResponseDto.length; ++i) {
			console.log("cat products",response.payload.categoryProductResponseDto[i].name);			
			console.log("cat products",response.payload.categoryProductResponseDto[i].id);

			currentRow.find("td:eq(1) select").append(
            `<option value="${response.payload.categoryProductResponseDto[i].id}">${response.payload.categoryProductResponseDto[i].name}</option>`
          );
        }

      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  }
  
//  getProductCategory();
  

  $(document).on("change", ".rate ,.tax , .qty", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    //calculate(currentRow);
    console.log("change ", currentRow);
//    calculateGst(currentRow);
    //calculate($(this));
  });
  
 
  $(document).on("change", ".productCategory", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
 //   alert($(this).val());
 
	currentRow.find("td:eq(2) input").val("");
 	currentRow.find("td:eq(3) input").val("");
 	currentRow.find("td:eq(4) input").val("");
 
 	calculate(currentRow);
 
    getProductByCategory(currentRow,$(this).val());
  });


  $(document).on("change", ".product", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
 //   alert($(this).val());
 
	currentRow.find("td:eq(2) input").val("");
 	currentRow.find("td:eq(3) input").val("");
 	currentRow.find("td:eq(4) input").val("");
 
 	calculate(currentRow);
 
  });


 /* $(document).on("click mouseout", ".deletBtn", function () {
    var currentRow = $(this).closest("tr");
    calculateGst(currentRow);
  });*/


});

$(document).on("change mouseout", ".qty", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("change mouseout", ".rate", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("change mouseout", ".tax", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("click mouseout", ".deletBtn", function () {
    var currentRow = $(this).closest("tr");
    calculate(currentRow);
    //calculate($(this));
});


$(document).on("click", ".deletBtn", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("change mouseout", "#Discount", function () {
 var subTotal = 0;
  var total = 0;
  
  subTotal=document.getElementById("subTotal").value;
  discount=document.getElementById("Discount").value;
  
  
  var fTotal = subTotal - parseInt(discount);
  
  if (isNaN(fTotal)) fTotal = "";
    {
      document.getElementById("Total").value = fTotal;
    }
});

function calculate(currentRow) {
  var qty = currentRow.find("td:eq(2) input").val();
  var rate = currentRow.find("td:eq(3) input").val();
  var amount = parseInt(qty) * parseInt(rate);
  console.log("AMOUNT--"+amount );
  //var total = (amount * parseFloat(tax)) / 100 + amount;
  var total = amount;
    //  currentRow.find("td:eq(4) input").val(amount);//

  if (isNaN(amount)) amount = "";
  {
    currentRow.find("td:eq(4) input").val(amount);
  }
  
    
//FOR GETTING SUBTOTAL
    lineWiseAmountTotal = 0;
    MainSubtotal= 0;
    $(".amount").each(function () 
    {
    	
    	var lineWiseAmount = $(this).val();
    	console.log("lineWiseAmount"+lineWiseAmount);
    	lineWiseAmountTotal = lineWiseAmount.split(",");
    	lineWiseAmountTotal.forEach(function (value) {
    		MainSubtotal += Number(value);
          });
    	
    	var formattedSubtotal = MainSubtotal.toFixed(2);
    	console.log("formattedSubtotal----------------"+ formattedSubtotal);
    	
        if (isNaN(formattedSubtotal)) formattedSubtotal = "";
        {
          document.getElementById("subTotal").value = formattedSubtotal;
        }
    });
    
  var subTotal = 0;
  var total = 0;
  
  subTotal=document.getElementById("subTotal").value;
  discount=document.getElementById("Discount").value;
  
  
  var fTotal = subTotal - parseInt(discount);
  
  if (isNaN(fTotal)) fTotal = "";
    {
      document.getElementById("Total").value = fTotal;
    }
  
 /* $(".total").each(function () {
    var lineWiseTotal = $(this).val();
    subTotal = lineWiseTotal.split(",");
    // console.log("Subtotal" + subTotal);
    subTotal.forEach(function (value) {
      total += Number(value);
    });
    var fTotal = total - parseInt(tds);
    var finalTotal = fTotal.toFixed(2);
    var formattedNumber = total.toFixed(2);
    //var formattedNumber01 = total.toFixed(2);

    console.log("The total in calculate function is: " + total);
    console.log("formattedNumber: " + formattedNumber);


    if (isNaN(finalTotal)) finalTotal = "";
    {
      document.getElementById("total02").value = finalTotal;
    }
  });*/





}


$(document).on("click", "#poApproveBtn", function () {
	
	$.get({
	   url:
	     server_url +
	     'purchase/approve/'+poid,
	   contentType: "application/json",
	   headers: authHeader,
	   //  data: JSON.stringify(add_form_data),
	   data: null,
	   success: function (response) {
	     console.log("post customer service data", response);

	     //console.log(response);
	     if (response.status == "OK") {
	       window.location.href = contextPath+"listPurchase";
			//var invID = response.payload;
		//	 alert(invID);

	       
	     }

	   },
	   error: function (error) {
	     console.log(error);
	     ajaxerrormsg(error);
	   },
	 });
	
	
});


$(document).on("click", "#poSendApprove", function () {
	
	$.get({
	   url:
	     server_url +
	     'purchase/sendForApproval/'+poid,
	   contentType: "application/json",
	   headers: authHeader,
	   //  data: JSON.stringify(add_form_data),
	   data: null,
	   success: function (response) {
	     console.log("post customer service data", response);

	     //console.log(response);
	     if (response.status == "OK") {
	       window.location.href = contextPath+"listPurchase";
			//var invID = response.payload;
		//	 alert(invID);

	       
	     }

	   },
	   error: function (error) {
	     console.log(error);
	     ajaxerrormsg(error);
	   },
	 });
	
	
});
