  var optionsData = "";
//var t = $('#invoiceCreator').DataTable();

$('#productCategory0').select2();
$('#product0').select2();

//document.getElementById("datePicker").valueAsDate = new Date();

$(document).ready(function () {

});

$(document).on("click", "#findPurchaseSubmitBtn", function () {


	var poNo = $("#poval").val();


    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `material/getByPO/${poNo}`,
  //    enctype: "multipart/form-data",
      headers: authHeader,
//      processData: false,
 //     contentType: false,
 //     data: null,
      success: function (response) {
        //row append
        
        console.log(response);

		var data = response.payload

 		$("#txtVendor").val(data.purchaseResponseDto.vendor);
 		
		$("#purchaseDate").val(data.purchaseResponseDto.poDate);

		$("#poidval").val(data.purchaseResponseDto.id);
		
		$("#inidval").val(data.id);
		

        for (i = 0; i < data.materialInPOitemStatusDto.length; ++i) {
			
			var productData = data.materialInPOitemStatusDto[i]
			$("#tableBody").append('<tr class="table-row"> '
			   + ' <td><input type="text" id="rmname"  class="form-input form-control " value="'+productData.rawmaterial.name+'" disabled> ' 
			   + '     <input type="hidden" id="rmid"  class="form-input form-control "  value="'+productData.rawmaterial.id+'" disabled> ' 
			   + '     <input type="hidden" id="itemPOId"  class="form-input form-control "  value="'+productData.id+'" disabled></td> '
			   + ' <td><input type="text" id="poQty"  class="form-input form-control " value="'+productData.poquantity+'" disabled></td> '
			   + ' <td><input type="text" id="receivedQty"  class="form-input form-control " value="'+productData.receivedquantity+'" disabled></td> '
			   + ' <td><input type="text" id="rejectedQty"  class="form-input form-control  " value="'+productData.rejectquantity+'" disabled></td> '
    		   + ' <td><input type="text" id="totalQtyReceived"  class="form-input form-control " value="'+productData.totalrecivedquantity+'" disabled></td> '
        	   + ' <td><input type="text" id="acceptQty"  class="form-input form-control integer" value="0"></td> '
        	   + ' <td><input type="text" id="rejectQty"  class="form-input form-control integer" value="0"></td> '
        	   + ' <td><input type="text" id="Remark"  class="form-input form-control " ></td> '
			+ ' </tr> ');
        }
        
      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  });
  
  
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
		

      },
      error: function (error) {
        console.log(error);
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
		  
		  
		  
/*		  cols +=
		         `<select name="titles" id="product${counter}" class="form-input demo product form-control" style="width: 100%" >
		           <option value="">Select</option> </select>*/
		  
     
    //  cols += `<td><input type="text" id="buyprice${counter}" class="form-input form-control" disabled=""></td>`;
      
      cols += `<td><input type="text" id="qty${counter}"  class="form-input nuz form-control qty  integer"></td>`;
      
	  
	//  <input type="text" id="availableQ${counter}" class="form-input  form-control" disabled>
	  
	  
//      cols += `<td><input type="text" id="availableQ${counter}" class="form-input  form-control" disabled></td>`;
//      	cols += `<td><input type="text" id="mstprice${counter}" class="form-input form-control" disabled></td>`;
      cols += `<td><input type="text" id="rate${counter}"  class="form-input nuz form-control rate decimal" > <input type="text" id="mstprice${counter}" class="form-input form-control" disabled></td>`;

      cols += `<td><input type="text" id="disocuntpr${counter}"  class="form-input nuz form-control disocuntpr decimal" >`;
      cols += `<select name="titles" id="disocunttype${counter}" class="form-input disocunttype form-control" ><option value="PER">%</option><option value="VAL">Rs.</option></select></td>`;
     
      cols += `<td><input type="text" id="disocunt${counter}"  class="form-input nuz form-control disocunt decimal" disabled></td>`;
      cols += `<td><input type="text" id="amount${counter}" class="form-input form-control rate amount" disabled ></td>`;
      
      cols += `<td><input type="text" id="gstpr${counter}"  class="form-input nuz form-control gstpr integer" disabled>	<input type="text" id="gstval${counter}" class="form-input  form-control" disabled></td>`;
      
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
   

 
 
   $(document).on("click", "#addMaterialInSubmit", function () {
	console.log("cell============");
	
	
	var arrayGrnDetailItemDtos = [];
	
	var arrayGrnDetailDtos = [];
	
	var array = [];

	var arraydatastatus = true;

 	

	for(var i = 0 ; i < $('#purchaseProducts tbody').find("tr").length ; i++){
		
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td").eq(11));
	//	console.log($('#invoiceCreator tbody').find("tr").eq(i).find("td:eq(11) input").val());
		
		var arrayItem = {};
		
		arrayItem["rmid"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(0) input:eq(0)").val();
		arrayItem["rawmaterial"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(0) input:eq(1)").val()
		arrayItem["itemPOId"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(0) input:eq(2)").val();
		arrayItem["poquantity"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(1) input").val();
		arrayItem["receivedquantity"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(2) input").val();
		arrayItem["rejectquantity"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(3) input").val();
		arrayItem["totalrecivedquantity"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(4) input").val();
		arrayItem["currentreceiv"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(5) input").val();
		arrayItem["currentreject"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(6) input").val();
		arrayItem["remarks"] = $('#purchaseProducts tbody').find("tr").eq(i).find("td:eq(7) input").val();
		
		
		
		arrayGrnDetailItemDtos.push(arrayItem);
	}
	
	console.log("========array=======",array);
	
	
	
	var arrayGrnDetail = {
   		grnDetailItemDtos : arrayGrnDetailItemDtos,
   		pono: $("#poidval").val() ,
    	indate: $("#inDate").val() ,
		challanno: $("#challanNo").val(),
		vaicalno: $("#vaicalNo").val(),
		personname: $("#personName").val()
	};
	
	arrayGrnDetailDtos.push(arrayGrnDetail);
	
	
		if (NotAllowedNullVal($("#poval"), "Purchase Order No ", "#error_block"))
		if (NotAllowedNullVal($("#inDate"), "In Date ", "#error_block"))
		if (NotAllowedNullVal($("#challanNo"), "Challan No ", "#error_block"))
		if (NotAllowedNullVal($("#vaicalNo"), "Vaical No ", "#error_block"))
		
		if (NotAllowedNullVal($("#personName"), "Person Name ", "#error_block")){
	         if (ValidateAcceptQty())
//              if (ValidateRate())
//               if (ValidateNotNull(".tax", "Tax"))
//               if (NotAllowedZeroVal($("#finaltotal"), "Final Total", "#error_block")){

      				console.log(array);
      
                    var add_form_data ={ 
						id :$("#inidval").val(),
						purchaseid : $("#poidval").val(),
						grnDetailDtos : arrayGrnDetail,
					};


					console.log("=add_form_data===",add_form_data)

                    $.post({
                      url: server_url + `material/add`,
                      contentType: "application/json",
                      headers: authHeader,
                      //  data: JSON.stringify(add_form_data),
                      data: JSON.stringify(add_form_data),
                      success: function (response) {
                        console.log("post customer service data", response);

                        if (response.status == "OK") {
                      		window.location.href = "listMaterial";
                        }
                      },
                      error: function (error) {
                        console.log(error);
                        ajaxerrormsg(error);
                      },
                    });
        }
        
  });
  
   
function ValidateAcceptQty()
  {
	//$(setupErrDiv).empty();
	var seen = new Set();
	 var duplicateFound = true;
	 
	$('#purchaseProducts tbody tr').each(function () {
	
		console.log("$(this)------",$(this));
		console.log("$(this)------",$(this).find('td'));
	
	  var poQty = $(this).find('td:eq(1) input').val();
	  var receivedQty = $(this).find('td:eq(2) input').val();
	  var currentAcceptQty = $(this).find('td:eq(5) input').val();
	//  var sett = $(this).find('td:eq(1) select').val();
	  
	//  var key = st + '-' + sht+ '-' +it+ '-' +sett;
	
	 var allowToAcceptedQty = parseInt(poQty) - parseInt(receivedQty);
	    
	    if (parseInt(currentAcceptQty) > parseInt(allowToAcceptedQty)) {
			//$(setupErrDiv).append("Accept Qty should not be greater than PO Qty minus Received Qty");
				errorBlock("#error_block", " Accept Qty should not be greater than PO Qty minus Received Qty ")
			duplicateFound = false;
			return false; // break out of loop
        }
	
	});
	
	return duplicateFound;
	
}
