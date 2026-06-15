  var optionsData = "";
//var t = $('#invoiceCreator').DataTable();

/*$('#productCategory0').select2();
$('#product0').select2();*/

document.getElementById("datePicker").valueAsDate = new Date();

$(document).ready(function () {

getProductCategory();



$.ajax({
	    type: 'GET',
	    url: server_url + 'customer/get',
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      console.log("vendors",response);
	      for ( i = 0; i < response.payload.length; ++i ) {
	    	  $('#customer').append(`<option value="${response.payload[i].id}">${response.payload[i].cnameloc}</option>`);
	      }
	    },
	    error: function (error) {
	      console.log(error);
	      ajaxerrormsg(error);
	    }
	  })







});

  $(document).on("change", ".productCategory", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    
    
    	currentRow.find("td input").val(0);
 		/*currentRow.find("td:eq(3) input").val(0);
 		currentRow.find("td:eq(4) input").val(0);
 		currentRow.find("td:eq(5) input").val(0);
 		
 		currentRow.find("td:eq(8) input").val(0);
 		currentRow.find("td:eq(9) input").val(0);
 		currentRow.find("td:eq(10) input").val(0);
 		currentRow.find("td:eq(11) input").val(0);
    */
   //  getProductByCategory(currentRow,$(this).val());
    
  });
  
  $(document).on("change", ".product", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    
    let part = $(this).val();
    var duplicates = true;
    
    console.log("============currentRow====",currentRow);
    
  	const array = [];

	const uniqueElements = new Set();
	
	for(var i = 0 ; i < $('#invoiceCreator tbody').find("tr").length ; i++){
		array.push(parseInt($('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(0) select:eq(1) option:selected").val()));
	}
console.log("============array====",array);
	array.forEach(item => {
	  if (uniqueElements.has(item)) {
	   errorBlock("#error_block", "Duplicate Product not allowed. Please select another");
	   duplicates = false;
	  } else {
	    uniqueElements.add(item);
	  }
	});
	

	if(duplicates){
		getProduct(currentRow,$(this).val());	
	}else{
		$(this).val("").trigger('change');
	}
    
  });


function getProductCategory() {
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `finishedGood/get`,
  //    enctype: "multipart/form-data",
      headers: authHeader,
//      processData: false,
 //     contentType: false,
 //     data: null,
      success: function (response) {
        //row append
        
        console.log(response);

		$(".productCategory").append('<option value="">Select</option>');

        for (i = 0; i < response.payload.length; ++i) {
			
          $(".productCategory").append(`<option value="${response.payload[i].id}">${response.payload[i].name}</option>`);
          optionsData = optionsData + `<option value="${response.payload[i].id}"> ${response.payload[i].name}</option>`;
          // console.log("serviceName optionsData", optionsData);
        }

        //console.log("service dropdown");
        //  console.log("re", response);
      },
      error: function (error) {
        ajaxerrormsg(error);
      },
    });
  }
  
  /*
  function getProductByCategory(currentRow,categoryId) {
	
    //service get api
    $("#"+currentRow.find("td:eq(0) select").eq(1).attr("id")).empty();//
    
    console.log(currentRow.find("td:eq(0) select").eq(1).attr("id"))
    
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
 		console.log(response);

        //row append
		console.log("cat products",response.payload.categoryProductResponseDto);

		$("#"+currentRow.find("td:eq(0) select").eq(1).attr("id")).append('<option value="">Select</option>');

        for (i = 0; i < response.payload.categoryProductResponseDto.length; ++i) {
          //$(".product").append(
			
			console.log("cat products",response.payload.categoryProductResponseDto[i].name);			
			console.log("cat products",response.payload.categoryProductResponseDto[i].id);

			$("#"+currentRow.find("td:eq(0) select").eq(1).attr("id")).append(`<option value="${response.payload.categoryProductResponseDto[i].id}">${response.payload.categoryProductResponseDto[i].name}</option>`
          );

          subTotalcalculate();
        }
      },
      error: function (error) {
        console.log(error);
        if (error.responseJSON != undefined) {
          console.log("error");
        } else {
          console.log("error");
        }
      },
    });
  }
  */
  
  /*
  function getProduct(currentRow,productId) { 
  
    $.ajax({
      type: "GET",
      url: server_url + `categoryProduct/getByID/${productId}`,
//      enctype: "multipart/form-data",
      headers: authHeader,
//      processData: false,
//      contentType: false,
//      data: null,
      success: function (response) {
        //row append
 		console.log(response);
 		
 		currentRow.find("td:eq(2) input:eq(1)").val(response.payload.currentInventory);
 		currentRow.find("td:eq(2) input:eq(0)").val(1);
 		currentRow.find("td:eq(3) input").val(response.payload.price);
// 		currentRow.find("td:eq(3) input:eq(1)").val(response.payload.price);
 		
// 		currentRow.find("td:eq(8) input").val(0);
 		currentRow.find("td:eq(6) input").val(response.payload.price);
// 		currentRow.find("td:eq(10) input").val(1);
 		
 		currentRow.find("td:eq(7) input:eq(1)").val(response.payload.gst);
 		currentRow.find("td:eq(7) input:eq(0)").val((response.payload.price*(response.payload.gst/100)).toFixed(2));
		currentRow.find("td:eq(8) input").val((response.payload.price + (response.payload.price*(response.payload.gst/100))).toFixed(2));
		
subTotalcalculate();

      },
      error: function (error) {
        console.log(error);
        if (error.responseJSON != undefined) {
          console.log("error");
        } else {
          console.log("error");
        }
      },
    });
    
  
   }
   */
   
     $(function () {
    // Start counting from the thiRD row
    var counter = 0;

    $("#addMore").on("click", function (event) {
      event.preventDefault();

		counter++;

      var newRow = $("<tr>");
      var cols = "";

      // Table columns
    /*  cols += '<th scrope="row">' + counter + "</th>";*/
      cols +=
        `<td><select name="titles" id="productCategory${counter}" class="form-input demo productCategory form-control" style="width: 100%" >
        <option value="">Select</option>` +
        optionsData +
        `</select></td>`;
		  
/*		  cols +=
		         `<select name="titles" id="product${counter}" class="form-input demo product form-control" style="width: 100%" >
		           <option value="">Select</option> </select>*/
		  
     
    //  cols += `<td><input type="text" id="buyprice${counter}" class="form-input form-control" disabled=""></td>`;
      
	  cols += `<td><input type="text" id="rate${counter}"  class="form-input nuz form-control rate decimal" > <input type="text" id="mstprice${counter}" class="form-input form-control" disabled></td>`;

	
      cols += `<td><input type="text" id="qty${counter}"  class="form-input nuz form-control qty  integer"></td>`;
      
	  
	  cols += `<td><input type="text" id="frate${counter}"  class="form-input nuz form-control frate decimal" > </td>`;

	  //<input type="text" id="mstprice${counter}" class="form-input form-control" disabled>
	//  <input type="text" id="availableQ${counter}" class="form-input  form-control" disabled>
	  
	  
//      cols += `<td><input type="text" id="availableQ${counter}" class="form-input  form-control" disabled></td>`;
//      	cols += `<td><input type="text" id="mstprice${counter}" class="form-input form-control" disabled></td>`;

      cols += `<td><input type="text" id="disocuntpr${counter}"  class="form-input nuz form-control disocuntpr decimal" >`;
      cols += `<select name="titles" id="disocunttype${counter}" class="form-input disocunttype form-control" ><option value="PER">%</option><option value="VAL">Rs.</option></select></td>`;
     
      cols += `<td><input type="text" id="disocunt${counter}"  class="form-input nuz form-control disocunt decimal" disabled></td>`;
      cols += `<td><input type="text" id="amount${counter}" class="form-input form-control rate amount" disabled ></td>`;
      
      cols += `<td><input type="text" id="gstpr${counter}"  class="form-input nuz form-control gstpr integer" ></td>`;
      
	  //	<input type="text" id="gstval${counter}" class="form-input  form-control" disabled>
	  
	  cols += `<td><input type="text" id="totalamount${counter}" class="form-input form-control rate rtotal" disabled></td>`;
     /* cols += `<td><a class="deletBtn deleteBtn1" id="deleteRow${counter}"><img  src="/images/delete.png"  ></a></td>`*/
	  cols += '<td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="/images/delete.png"  ></a></td>';

      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
      
      
      /*$('#productCategory'+counter).select2();
	  $('#product'+counter).select2();*/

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
   
   
	$(document).on("change", ".rate,.disocunt,.amount,.qty,.rtotal,.frate,.gstpr", function () {
	
	var currentRow = $(this).closest("tr");
	
    	rowCalculate(currentRow);
  });
  
    $(document).on("change", ".disocunttype", function () {
	
		var currentRow = $(this).closest("tr");
	
		if($(this).val() == "VAL"){
			currentRow.find("td:eq(4) input").val(0);
//			currentRow.find("td:eq(5) input:eq(1)").prop('disabled', true);
		}else{
			currentRow.find("td:eq(4) input").val(0);
		}
		
		currentRow.find("td:eq(5) input").val(parseFloat(0).toFixed(2));
		
		rowCalculate(currentRow);
  });
  
  $(document).on("change", ".disocuntpr", function () {
	
		var currentRow = $(this).closest("tr");
	
		console.log(currentRow.find("td:eq(3) select option:selected").val())
	
		var disocuntv = 0 ;
	
//		$(this).val();
		if(currentRow.find("td:eq(4) select option:selected").val() == "PER"){
			
			disocuntv  = (currentRow.find("td:eq(2) input:eq(0)").val() * ( currentRow.find("td:eq(3) input").val() /100)).toFixed(2);
		}
		
		if(currentRow.find("td:eq(4) select option:selected").val() == "VAL"){
			
			disocuntv  = currentRow.find("td:eq(4) input").val();
		}
		
		
		 
	
		
//		currentRow.find("td:eq(7) input").prop('disabled', true);
		currentRow.find("td:eq(5) input").val(parseFloat(disocuntv).toFixed(2));
		
		rowCalculate(currentRow);
  });
  
  
 
  $(document).on("change", "#placeOfSupply", function () {
	
	console.log($("#placeOfSupply").val());
	
		if($("#placeOfSupply").val() == "INTER" ){
			$("#igstdiv").hide();
			$("#csgstdiv").show();
		}
		
		if($("#placeOfSupply").val() == "INTRA" ){
			$("#igstdiv").show();
			$("#csgstdiv").hide();			
		}
	
	subTotalcalculate();
	
  });
  
  $(document).on("click", "#modalBtn", function () {
	
	$("#staticBackdrop").modal('show');
  });
  
  $(document).on("change", "#printPdf", function () {
	
    var downloadPdf = server_url + `generatefile/generateBill/${id}`;
    window.location.href = downloadPdf;
	window.open($(this).attr("href"), "_blank");
  });

  
function rowCalculate(currentRow){
	
	var price = 0;
	var discount = 0;
	var amount = 0;
	var quantity = 0;
	var gst = 0;
	var total = 0;
	var tamount=0;
	
	console.log(currentRow.find("td:eq(1) input:eq(0)").val());
	
	price = currentRow.find("td:eq(1) input:eq(0)").val();
	
	//alert(price);
	discount = currentRow.find("td:eq(5) input:eq(0)").val();
	quantity = currentRow.find("td:eq(2) input:eq(0)").val();
	
	
	price = (Number.isNaN(parseFloat(price)) ? 0 : parseFloat(price));
	discount = (Number.isNaN(parseFloat(discount)) ? 0 : parseFloat(discount));
	quantity = (Number.isNaN(parseFloat(quantity)) ? 0 : parseFloat(quantity));
	
	tamount= (price * quantity );
	
	amount = (price * quantity ) - discount ;
	
	amount = (Number.isNaN(parseFloat(amount)) ? 0 : parseFloat(amount));
	
	
	currentRow.find("td:eq(3) input").val(tamount.toFixed(2));	

	
	currentRow.find("td:eq(6) input").val(amount.toFixed(2));	
		
	
	gst = currentRow.find("td:eq(7) input:eq(1)").val();
	gst = (Number.isNaN(parseFloat(gst)) ? 0 : parseFloat(gst));
	

	
	currentRow.find("td:eq(6) input:eq(0)").val(amount );
	
	
//	currentRow.find("td:eq(7) input:eq(0)").val((amount * (gst/100)).toFixed(2));

	
	//total = currentRow.find("td:eq(8) input").val(amount * quantity);
	total = currentRow.find("td:eq(8) input").val((amount +( amount * (gst/100))).toFixed(2));
	
	/* var gstv = 0;
	var subTotal = 0;
	
	 gstv = (Number.isNaN(parseFloat($("#gstv").val())) ? 0 : parseFloat($("#gstv").val()));
	 subTotal = (Number.isNaN(parseFloat($("#subTotal").val())) ? 0 : parseFloat($("#subTotal").val()));
	
  	var totalFinalCostOfBody = gstv + subTotal;
	
	$("#Finaltotal").val(Number.isNaN(parseFloat(totalFinalCostOfBody)) ? 0 : parseFloat(totalFinalCostOfBody).toFixed(2));
	*/
	
	subTotalcalculate();
 }
  
  
  
 function subTotalcalculate(){
	
  	var totalFinalCostOfBody = 0;
  	
  	var totalGstCostOfBody = 0;
	
	var gstper=0;
	
	console.log($('#invoiceCreator tbody').find("tr").length);
	
	for(var i = 0 ; i < $('#invoiceCreator tbody').find("tr").length ; i++){
		
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td").eq(11));
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(11) input").val());
		
		var totalProcessCost = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(6) input").val();
		
		
		gstper= $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(7) input").val();
		
			var totalGstProcessCost =(totalProcessCost * gstper)/100;
		
		
		// var totalGstProcessCost = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(7) input").val();
		
		 totalFinalCostOfBody += parseFloat(totalProcessCost);
		 
		 totalGstCostOfBody += parseFloat(totalGstProcessCost);
	}
	
/*	var t = $('#invoiceCreator').DataTable();
	
	t.rows().every( function ( rowIdx, tableLoop, rowLoop ) {

		var data = this.data();

		console.log("cell============",t.cell(rowLoop, 9).nodes().to$().find('input').val() );
			
		 var totalProcessCost = parseFloat(t.cell(rowLoop,9).nodes().to$().find('input').val());
	    	 
	     totalFinalCostOfBody += totalProcessCost;
	});
		
*/
		
	$("#subTotal").val(Number.isNaN(parseFloat(totalFinalCostOfBody)) ? 0 : parseFloat(totalFinalCostOfBody).toFixed(2));

	if($("#placeOfSupply").val() == "INTER" ){
		$("#igstdiv").hide();
		$("#csgstdiv").show();
		
		var totalGstCostOfBodyV = totalGstCostOfBody/2;
		
		$("#igstfv").val(0);
		$("#cgstfv").val((totalGstCostOfBodyV).toFixed(2));
		$("#sgstfv").val((totalGstCostOfBodyV).toFixed(2));
	}
	
	if($("#placeOfSupply").val() == "INTRA" ){
		
		$("#igstfv").val((totalGstCostOfBody).toFixed(2));
		$("#cgstfv").val(0);
		$("#sgstfv").val(0);
		
		$("#igstdiv").show();
		$("#csgstdiv").hide();			
	}

	var totalFinalCostOfBodyV = (totalFinalCostOfBody + totalGstCostOfBody ).toFixed(2) ; 

	$("#finaltotal").val(Number.isNaN(parseFloat(totalFinalCostOfBodyV)) ? 0 : parseFloat(totalFinalCostOfBodyV).toFixed(2));
	
 }
 
  function finalTotalcalculate(){
	var gstv = $("#subTotal").val() * ($("#gstp").val() /100);
	$("#gstv").val(parseFloat(gstv).toFixed(2));

	var gstv = 0;
	var subTotal = 0;	
	
	 gstv = (Number.isNaN(parseFloat($("#gstv").val())) ? 0 : parseFloat($("#gstv").val()));
	 subTotal = (Number.isNaN(parseFloat($("#subTotal").val())) ? 0 : parseFloat($("#subTotal").val()));
	
  	var totalFinalCostOfBody = gstv + subTotal;
	
	$("#finaltotal").val(Number.isNaN(parseFloat(totalFinalCostOfBody)) ? 0 : parseFloat(totalFinalCostOfBody).toFixed(2));
 }
 
 
   $(document).on("click", "#submitBtn", function () {
	console.log("cell============");
	
	var array = [];

	var arraydatastatus = true;

 	

    var headers = [
			"finishedgood",
			"masterprice",
			"sellingprice",
			"quantity",
			"price",
			"discounttype",
			"discountpr",
			"discount",
			"priceafterdiscount",
			"totalprice",
			"gstpr"
    ];

	
	
	for(var i = 0 ; i < $('#invoiceCreator tbody').find("tr").length ; i++){
		
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td").eq(11));
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(11) input").val());
		
		var arrayItem = {};
		
		arrayItem["finishedgood"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(0) select:eq(0) option:selected").val();
		
		arrayItem["sellingprice"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(1) input:eq(0)").val();
		arrayItem["masterprice"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(1) input:eq(1)").val();
		
		arrayItem["quantity"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(2) input:eq(0)").val();
		arrayItem["price"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(3) input").val();
		
		arrayItem["discountpr"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(4) input").val();
		arrayItem["discounttype"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(4) select option:selected").val();
		
		
		arrayItem["discount"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(5) input").val();
		arrayItem["priceafterdiscount"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(6) input").val();
		
		
		arrayItem["gstpr"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(7) input:eq(0)").val();
		arrayItem["totalprice"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(8) input").val();
				
		
		//arrayItem["buyprice"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(1) input").val();
		
		//	arrayItem["availableqty"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(2) input:eq(1)").val();
		
		//	arrayItem["gstval"] = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(7) input:eq(0)").val();
		
		
		array.push(arrayItem);
	}
	
	console.log("========array=======",array);

  /*  $("#invoiceCreator tr")
      .has("td")
      .each(function () {
		
        var arrayItem = {};
        
        $("td", $(this)).each(function (index, item) {
			
          if (index == "0") {
			
			if($(item).find("option:selected").val() == ""){
				
				arraydatastatus = false;
				
			}else{
				arrayItem[headers[index]] = $(item).find("option:selected").val();
			}
			
          } else {
			
			if($(item).find("input").val() == ""){
				
				
				
				if (index == "2" || index == "7") {
					
				}else{
					
					arraydatastatus = false;
				}
				
				
			}else{
				arrayItem[headers[index]] = $(item).find("input").val(); //index = 0-8
			}
          }
        });
        
        if(arraydatastatus){
			array.push(arrayItem);	
		}
      });

	console.log("========arraydatastatus=======",arraydatastatus)
*/
		if (NotAllowedNullVal($("#customer"), "Customer Name", "#error_block"))
//			if (booleanVal(arraydatastatus, "Your Billing List is incomplete ", "#error_block"))
	         if (ValidateQty())
              if (ValidateRate())
               if (ValidateNotNull(".tax", "Tax"))
               if (NotAllowedZeroVal($("#finaltotal"), "Final Total", "#error_block")){
      				console.log(array);
                    var add_form_data = {

                      date : $("#datePicker").val(),
                      billtype : $("#billtype").val(),
                      placeOfSupply : $("#placeOfSupply").val() ,
                      customer: $("#customer").val(),
                      customeremail: $("#customerEmail").val(),
                      customercontact: $("#custContact").val() ,                      
//                    billno: $("#billNo").val(),
//                    salesperson: $("#salesperson").val() ,
                      billingaddress: $("#billingAdd").val() ,
                      
                      subtotal: $("#subTotal").val() ,
                      
                      igstvalue: $("#igstfv").val() ,
                      cgstvalue: $("#cgstfv").val() ,
                      sgstvalue: $("#sgstfv").val() ,
                      
                      total: $("#finaltotal").val() ,
                      
                      remark: $("#invoiceMsg").val(),
                      terms: $("#terms").val(),                      
                      
                      billingProductIncomingDtos: array,
                    };

					console.log("=add_form_data===",add_form_data)

                    $.post({
                      url: server_url + `billing/add`,
                      contentType: "application/json",
                      headers: authHeader,
                      //  data: JSON.stringify(add_form_data),
                      data: JSON.stringify(add_form_data),
                      success: function (response) {
                        console.log("post customer service data", response);
                        //console.log(response);
                        if (response.status == "OK") {
                         window.location.href = contextPath+"listBilling";
                      
                    //  		$("#staticBackdrop").modal('show');
                    
                    		// generateBillPdffile(response.payload.id);
                      
                        }
                      },
                      error: function (error) {
                        ajaxerrormsg(error);
                      },
                    });
        }
        
  });
  
  
  function generateBillPdffile(id) {
  
   	$.ajax({
        url: server_url + `generatefile/generateBill/${id}`, // Replace with the URL to your PDF
        method: 'GET',
        xhrFields: {
            responseType: 'arraybuffer'
        },
        success: function(data) {
            // Convert the byte array to a Blob
            var blob = new Blob([data], { type: 'application/pdf' });

            // Create a URL for the Blob
            var url = URL.createObjectURL(blob);

            // Set the URL as the src of the iframe
            $('#pdfViewer').attr('src', url).show();

            // Function to print the PDF
            $('#printButton').click(function() {
                var iframe = document.createElement('iframe');
                iframe.style.position = 'absolute';
                iframe.style.width = '0';
                iframe.style.height = '0';
                iframe.style.border = '0';
                iframe.src = url;
                document.body.appendChild(iframe);
                iframe.onload = function () {
                    iframe.contentWindow.print();
                    document.body.removeChild(iframe);
                };
            });
            
            $("#staticBackdrop").modal('show');
        },
        error: function(error) {
            ajaxerrormsg(error);
        }
    });
  
  }