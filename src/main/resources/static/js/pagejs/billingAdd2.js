  var optionsData = "";
//var t = $('#invoiceCreator').DataTable();

$('#productCategory0').select2();
$('#product0').select2();

document.getElementById("datePicker").valueAsDate = new Date();

$(document).ready(function () {

getProductCategory()

});

  $(document).on("change", ".productCategory", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    
    
    
 		currentRow.find("td:eq(3) input").val(0);
 		currentRow.find("td:eq(4) input").val(0);
 		currentRow.find("td:eq(5) input").val(0);
 		
 		currentRow.find("td:eq(8) input").val(0);
 		currentRow.find("td:eq(9) input").val(0);
 		currentRow.find("td:eq(10) input").val(0);
 		currentRow.find("td:eq(11) input").val(0);
    
     getProductByCategory(currentRow,$(this).val());
    
  });
  
  $(document).on("change", ".product", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    
    
     getProduct(currentRow,$(this).val());
    
  });


function getProductCategory() {
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `category/get`,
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
  
  
  function getProductByCategory(currentRow,categoryId) {
	
    //service get api
    currentRow.find("td:eq(1) select").empty();//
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

		currentRow.find("td:eq(1) select").append('<option value="">Select</option>');

        for (i = 0; i < response.payload.categoryProductResponseDto.length; ++i) {
          //$(".product").append(
			
			console.log("cat products",response.payload.categoryProductResponseDto[i].name);			
			console.log("cat products",response.payload.categoryProductResponseDto[i].id);

			currentRow.find("td:eq(1) select").append(
            `<option value="${response.payload.categoryProductResponseDto[i].id}">${response.payload.categoryProductResponseDto[i].name}</option>`
          );

          subTotalcalculate();
        }
      },
      error: function (error) {
         ajaxerrormsg(error);
      },
    });
  }
  
  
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
 		
 		currentRow.find("td:eq(3) input").val(response.payload.currentInventory);
 		currentRow.find("td:eq(4) input").val(response.payload.price);
 		currentRow.find("td:eq(5) input").val(response.payload.price);
 		
 		currentRow.find("td:eq(8) input").val(0);
 		currentRow.find("td:eq(9) input").val(response.payload.price);
 		currentRow.find("td:eq(10) input").val(1);
 		currentRow.find("td:eq(11) input").val(response.payload.price);

subTotalcalculate();

      },
      error: function (error) {
         ajaxerrormsg(error);
      },
    });
    
  
   }
   
   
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
        cols +=
        `<td><select name="titles" id="product${counter}" class="form-input demo product form-control" style="width: 100%" >
          <option value="">Select</option> </select></td>`;
     
      cols += `<td><input type="text" id="buyprice${counter}" class="form-input form-control" disabled=""></td>`;
      cols += `<td><input type="text" id="availableQ${counter}" class="form-input sku form-control" disabled></td>`;
      cols += `<td><input type="text" id="mstprice${counter}" class="form-input form-control" disabled></td>`;
      cols += `<td><input type="text" id="rate${counter}"  class="form-input nuz form-control rate decimal" ></td>`;
      cols += `<td><select name="titles" id="disocunttype${counter}" class="form-input disocunttype form-control" ><option value="VAL">Value </option><option value="PER">Percentage</option></select></td>`;
      cols += `<td><input type="text" id="disocuntpr${counter}"  class="form-input nuz form-control disocuntpr decimal" disabled></td>`;
      cols += `<td><input type="text" id="disocunt${counter}"  class="form-input nuz form-control disocunt decimal"></td>`;
      cols += `<td><input type="text" id="amount${counter}" class="form-input form-control rate amount" disabled ></td>`;
      cols += `<td><input type="text" id="qty${counter}"  class="form-input nuz form-control qty  integer">	</td>`;
	  cols += `<td><input type="text" id="totalamount${counter}" class="form-input form-control rate rtotal" disabled></td>`;
      cols += `<td><a class="deletBtn deleteBtn1" id="deleteRow${counter}"><img  src="/images/delete.png"  ></a></td>`;

      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
      
      
      $('#productCategory'+counter).select2();
	  $('#product'+counter).select2();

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
   
   
	$(document).on("change", ".rate,.disocunt,.amount,.qty,.rtotal", function () {
	
	var currentRow = $(this).closest("tr");
	
    	rowCalculate(currentRow);
  });
  
    $(document).on("change", ".disocunttype", function () {
	
		var currentRow = $(this).closest("tr");
	
		if($(this).val() == "VAL"){
			currentRow.find("td:eq(7) input").val(0);
			currentRow.find("td:eq(7) input").prop('disabled', true);
		}else{
			currentRow.find("td:eq(7) input").prop('disabled', false);
		}
		
  });
  
  $(document).on("change", ".disocuntpr", function () {
	
		var currentRow = $(this).closest("tr");
	
//		$(this).val();
		
		var disocuntv = currentRow.find("td:eq(5) input").val() * ($(this).val() /100);
	
		
//		currentRow.find("td:eq(7) input").prop('disabled', true);
		currentRow.find("td:eq(8) input").val(parseFloat(disocuntv).toFixed(2));
		
		rowCalculate(currentRow);
  });
  
  
  $(document).on("change", "#gstp", function () {
	
	
	finalTotalcalculate();
  });
  
  $(document).on("change", "#gstv", function () {
	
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
	var total = 0;
	
	console.log(currentRow.find("td:eq(5) input").val());
	
	price = currentRow.find("td:eq(5) input").val();
	discount = currentRow.find("td:eq(8) input").val();
	
	price = (Number.isNaN(parseFloat(price)) ? 0 : parseFloat(price));
	discount = (Number.isNaN(parseFloat(discount)) ? 0 : parseFloat(discount));
	
	amount = price - discount ;
	
	amount = (Number.isNaN(parseFloat(amount)) ? 0 : parseFloat(amount));
	
	currentRow.find("td:eq(9) input").val(amount);	
		
	quantity = currentRow.find("td:eq(10) input").val();
	
	quantity = (Number.isNaN(parseFloat(quantity)) ? 0 : parseFloat(quantity));
	
		total = currentRow.find("td:eq(11) input").val(amount * quantity);
	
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
	
	console.log($('#invoiceCreator tbody').find("tr").length);
	
	for(var i = 0 ; i < $('#invoiceCreator tbody').find("tr").length ; i++){
		
		console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td").eq(11));
		console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(11) input").val());
		
		var totalProcessCost = $('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(11) input").val();
		
		 totalFinalCostOfBody += parseFloat(totalProcessCost);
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
	$("#finaltotal").val(Number.isNaN(parseFloat(totalFinalCostOfBody)) ? 0 : parseFloat(totalFinalCostOfBody).toFixed(2));
	
	finalTotalcalculate();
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
		"category",
		"categoryproduct",
		"buyprice",
		"availableqty",
		"masterprice",
		"sellingprice",
		"discounttype",
		"discountpr",
		"discount",
		"priceafterdiscount",
		"quantity",
		"totalprice"
    ];

    $("#invoiceCreator tr")
      .has("td")
      .each(function () {
		
        var arrayItem = {};
        
        $("td", $(this)).each(function (index, item) {
			
	//		console.log("======index=========",index);
			
          if (index == "0" || index == "1") {
			
	//		console.log("======val=========",$(item).find("option:selected").val());
			
			if($(item).find("option:selected").val() == ""){
				
				arraydatastatus = false;
				
			}else{
				arrayItem[headers[index]] = $(item).find("option:selected").val();
			}
			
	        
			
      /*      if (index == "0") {
				
				 console.log("index0---", index);

              arrayItem[headers[index]] = $(item).find("option:selected").val();
            } else if (index == "1") {
								 console.log("index11---", index);

              arrayItem[headers[index]] = $(item).find("option:selected").val();
              console.log("TAX vAL", $(item).find("option:selected").val());
              //NotAllowedNullVal1($(item).find("option:selected").text() , "service01 name" , "#error_block")
            }*/
          } else {
			
	//		console.log("======val=========",$(item).find("input").val());

			if($(item).find("input").val() == ""){
				
				
				
				if (index == "2" || index == "7") {
					
				}else{
					
					arraydatastatus = false;
				}
				
				
			}else{
				arrayItem[headers[index]] = $(item).find("input").val(); //index = 0-8
			}
          }
          
         
            
   //          console.log("======arraydatastatus=========",arraydatastatus);
          //  console.log("TD =" + arrayItem[headers[index]]);
        });
        
      
       
        
        if(arraydatastatus){
			array.push(arrayItem);	
		}
        
       // console.log("array", array.push(arrayItem));
    //    cnt++;
      });

	console.log("========arraydatastatus=======",arraydatastatus)

if (NotAllowedNullVal($("#customer"), "Customer Name", "#error_block"))
		if (booleanVal(arraydatastatus, "Your Billing List is incomplete ", "#error_block"))
			
	         if (ValidateQty())
              if (ValidateRate())
               if (ValidateNotNull(".tax", "Tax"))
               if (NotAllowedZeroVal($("#finaltotal"), "Final Total", "#error_block")){

      console.log(array);
      
                    var add_form_data = {

                      date : $("#datePicker").val(),
                      billtype : $("#billtype").val(),
                      customer: $("#customer").val(),
                      customeremail: $("#customerEmail").val(),
                      customercontact: $("#custContact").val() ,                      
//                    billno: $("#billNo").val(),
//                    salesperson: $("#salesperson").val() ,
                      billingaddress: $("#billingAdd").val() ,
                      
                      subtotal: $("#subTotal").val() ,
                      gstpercentage: $("#gstp").val() ,
                      gstvalue: $("#gstv").val() ,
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
                      //    window.location.href = contextPath+"listBilling";
                      
                      		$("#staticBackdrop").modal('show');
                      
                        }
                      },
                      error: function (error) {
                         ajaxerrormsg(error);
                      },
                    });
        }
        
  });
  
  
  $(document).on("click", "#submitBtn1", function () {
  
    var id = "f95e083e07"
  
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
  
  });