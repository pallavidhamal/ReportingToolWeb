var grnno="";

$(document).ready(function () {
	grnno=getUrlParameter("grnno");
});

$(document).on("click", "#findPurchaseSubmitBtn", function () {


    $.ajax({
      type: "GET",
      url: server_url + `material/getById/${grnno}`,
      headers: authHeader,
      success: function (response) {
        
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
			   + '     <input type="text" id="rmid"  class="form-input form-control "  value="'+productData.rawmaterial.id+'" disabled> ' 
			   + '     <input type="text" id="itemPOId"  class="form-input form-control "  value="'+productData.id+'" disabled></td> '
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
   
   
