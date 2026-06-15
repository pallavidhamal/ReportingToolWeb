var itemOptions;
//$('#productCategory').select2();
//$('#product').select2();  

$(document).ready(function () {
	
	
	getAllRmItems();
	
  var optionsData = "";
   $.ajax({
		    type: 'GET',
		    url: server_url + 'vendarMaster/get',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log("vendors",response);
		      for ( i = 0; i < response.payload.length; ++i ) {
		    	  $('#Vendor').append(`<option value="${response.payload[i].vendorID}">${response.payload[i].companyName}</option>`);
		      }
		    },
		    error: function (error) {
		      console.log(error);
		      ajaxerrormsg(error);
		    }
		  })
  

		  $.ajax({
		  	    type: 'GET',
		  	    url: server_url + 'rvlocation/get',
		  	    enctype: 'multipart/form-data',
		  	    headers: authHeader,
		  	    processData: false,
		  	    contentType: false,
		  	    data: null,
		  	    success: function (response) {
		  	      console.log("locations",response);
		  	      
				  for ( i = 0; i < response.payload.length; ++i ) {
		  	    	  $('#Shipto').append(`<option value="${response.payload[i].id}">${response.payload[i].location}</option>`);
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
        `<td><select name="titles" id="rawMaterial${counter}" class="form-input demo rawMaterial form-control "  style="width: 100%">
          ` +
        optionsData +
        `</select></td>`;
       /* cols +=
        `<td><select name="titles" id="product${counter}" class="form-input demo product form-control"  style="width: 100%">
          <option value="">Select</option> </select></td>`;*/
          
      cols += `<td><input class="avlqty form-control nuz rounded-0 integer" type="text"  id="avlqty" disabled></td>`;
      
      cols += `<td><input class="qty form-control nuz rounded-0 integer" type="text"  id="qty" ></td>`;
      cols += `<td><input class="form-control rounded-0 rate nuz decimal" type="text" id="rate" ></td>`;
      cols += `<td><input class="form-control rounded-0 amount" type="text " id="amount" disabled></td>`;
     
      cols +=
        '<td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="/images/delete.png"  ></a></td>';

      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);

   //   $('#productCategory'+counter).select2();
	//  $('#product'+counter).select2(); 
		$("#rawMaterial"+counter).append(itemOptions);
	
	 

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
	$(document).on("click", "#addPurchaseSubmit", function (e) {
	
    e.preventDefault();
	savePO("Draft")

  });

  
  $(document).on("click", "#sendApprBtn", function (e) {

    e.preventDefault();
  	savePO("SendForApproval")

  });
  
  
  function savePO(purtype)
  {
	
	
	console.log("purtype="+purtype);
	var array = [];

	    var headers = [
	      	"rawmaterial",
	        "avlqty",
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
	            if (index == "0") {
					
					 console.log("index0---", index);

	              arrayItem[headers[index]] = $(item).find("option:selected").val();
	            } else if (index == "1") 
				{  
					//aval qty
				 }
	           else {
								 console.log("indexn---", index);

	            arrayItem[headers[index]] = $(item).find("input").val(); //index = 0-8
	          }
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
			if (NotAllowedNullVal($("#deliveryDate"), "Expected Delivery Date", "#error_block"))
				if (NotAllowedNullVal($("#Shipto"), "Shipping Location", "#error_block"))
		//	if (NotAllowedNullVal($("#poNo"), "PO Number ", "#error_block"))
	        if (ValidateRm())
				if (ValidateRMRow()) 
	           if (ValidateNotNull(".qty", "Quantity"))
				if (ValidateNotNull(".rate", "Rate"))
					{
	                    var add_form_data = {
	                      //poNo: $("#poNo").val(),ValidateRm
						  poStatus :purtype,
	                      poDate: $("#purchaseDate").val() !== "" ? $("#purchaseDate").val() : null,
						  deliveryDate: $("#deliveryDate").val() !== "" ? $("#deliveryDate").val() : null,
	                      vendorID: $("#Vendor").val() !== "" ? $("#Vendor").val() : null,
						  locationID:$("#Shipto").val() !== "" ? $("#Shipto").val() : null,
	                      subTotal: $("#subTotal").val() !== "" ? $("#subTotal").val() : null,
	                      discounts : $("#Discount").val() !== "" ? $("#Discount").val() : null,
	                      totalAmount: $("#Total").val() !== "" ? $("#Total").val() : null,
	                      remarks: $("#Remark").val() !== "" ? $("#Remark").val() : null,
						  terms: $("#Terms").val() !== "" ? $("#Remark").val() : null,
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
	
	
  }

  // --------------------------
   $(document).on("change", ".rawMaterial", function () {
     //alert( "Rate " + $(this).val() );
     var currentRow = $(this).closest("tr");
	 var rmId=$(this).val();
	 getRmInv(rmId,currentRow);
   });

  //-------------------------

  function getRmInv(rmId,currentRow)
   {
	var invcnt=0;
	$.ajax({
	       type: "GET",
	       url: server_url + `rawMaterial/getRMInventory/`+rmId,
	       enctype: "application/json",
	       headers: authHeader,
	       processData: false,
	       contentType: false,
	       data: null,
	       success: function (response) {
			
			if(response.payload==undefined)
				invcnt=0;
			else
			invcnt=response.payload.inventorycount;
			
			
			currentRow.find("td:eq(1) input").val(invcnt);
			   
	       },

	       error: function (error) {
	           ajaxerrormsg(error);
	       },
		   
		 
	   });
	   
 }   
  
  
  
/*  $(document).on("change", ".rate ,.tax , .qty", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    //calculate(currentRow);
    console.log("change ", currentRow);
//    calculateGst(currentRow);
    //calculate($(this));
  });
  
  */
  
  
/* 
  $(document).on("change", ".productCategory", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
 //   alert($(this).val());
 
	currentRow.find("td:eq(3) input").val("");
 	currentRow.find("td:eq(4) input").val("");
 	currentRow.find("td:eq(5) input").val("");
 
	//$("#Discount").val("");
 
 	calculate(currentRow);
 
    //getProductByCategory(currentRow,$(this).val());
  });*/

/*
  $(document).on("change", ".product", function () {
    var currentRow = $(this).closest("tr");
 
 	getProduct(currentRow,$(this).val());
 
	currentRow.find("td:eq(3) input").val("");
 	currentRow.find("td:eq(4) input").val("");
 	currentRow.find("td:eq(5) input").val("");
 
 	calculate(currentRow);
 
  });*/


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

/*$(document).on("change mouseout", ".tax", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});*/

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
  
  var fTotal = (subTotal - parseFloat(Number(discount))).toFixed(2);

 // var fTotal = subTotal - parseInt(discount);
  
  /*if (isNaN(fTotal)) fTotal = "";
    {*/
      document.getElementById("Total").value = fTotal;
    //}
});

function calculate(currentRow) {
  var qty = currentRow.find("td:eq(2) input").val();
  qty = qty || 0;
  var rate = currentRow.find("td:eq(3) input").val();
  rate = rate || 0;
  var amount = parseInt(qty) * parseFloat(rate);
  
  console.log("AMOUNT--"+amount );
  //var total = (amount * parseFloat(tax)) / 100 + amount;
  var total = parseFloat(amount).toFixed(2);
    //  currentRow.find("td:eq(4) input").val(amount);//

  if (isNaN(amount)) amount = "";
  {
    currentRow.find("td:eq(4) input").val(total);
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
  
  console.log("discount--",discount);
  console.log("discount-22-",parseFloat(Number(discount)));
  
  
/*  
  if(discount=="")
	discount=0;*/

   var fTotal = (subTotal - parseFloat(Number(discount))).toFixed(2);
   
   
   console.log("fTotal---",fTotal);

/*  
  if (isNaN(fTotal)) 
    {
		
		console.log("isNaN---");
		*/
      document.getElementById("Total").value = fTotal;
 //   }
  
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




   
   
   function getAllRmItems()
   		{
   			$.ajax({
   			       type: "GET",
   			       url: server_url + `rawMaterial/get`,
   			       enctype: "application/json",
   			       headers: authHeader,
   			       processData: false,
   			       contentType: false,
   			       data: null,
   			       success: function (response) {
   						$(".rawMaterial").empty();
   					//	$("#editItem").empty();
   						//$(".addItem").append('<option value="0">  Select item </option>');
   						
   						itemOptions='<option value="0">  Select Item </option>';

   						
   					//	$("#editItem").append('<option value="0">  Select item </option>');

   			           for (i = 0; i < response.payload.length; ++i) {
   			             
   						//  $(".addItem").append(`<option value="${response.payload[i].itemid}">${response.payload[i].itemdesc}</option>`);
   						   
   						itemOptions=itemOptions+`<option value="${response.payload[i].id}">${response.payload[i].name}</option>`;
   						
   						//   $("#editItem").append(`<option value="${response.payload[i].itemid}">${response.payload[i].itemdesc}</option>`);
   			           }
   					   
   					   $(".rawMaterial").append(itemOptions);
   					   
   			       },

   			       error: function (error) {
   			           ajaxerrormsg(error);
   			       },
   			   });
   		}   
		
		$(document).on("change keyup input", "input.decimal", function () {
			(($(this).val() == "") ? $(this).val(0) : "" );
		});		
		
		function ValidateRMRow()
			{
				//$(setupErrDiv).empty();
				var seen = new Set();
				 var duplicateFound = true;
				 
				$('#purchaseProducts tr').each(function () {
				
				  var it = $(this).find('td:eq(0) select').val();
				//  var sett = $(this).find('td:eq(1) select').val();
				  
				//  var key = st + '-' + sht+ '-' +it+ '-' +sett;
				
				var key = it;

				  if (seen.has(key)) {
					
					console.log("dupp found "+key);
					
					//$(setupErrDiv).append("Duplicate row found");
					errorBlock("#error_block", " Duplicate row for Item found ")
					
				    duplicateFound = false;
				    return false; // break out of loop
				  } else {
				    seen.add(key);
				  }
				});
				
				return duplicateFound;
				
			}
				
			
		
		
		function ValidateRm()
		{
				$(".rawMaterial").each(function() {
					
				if(SelectBoxNotAllowedNullVal($(this),"Raw Material","#error_block"))	
				     {
						
				    	flag=true; 
				    	console.log("iff-----");
				     }
					 else
					 {
						 flag=false;
						 return flag;
						 console.log("else-----");
					 }
				 });
				return flag;
		}	
		
		

	