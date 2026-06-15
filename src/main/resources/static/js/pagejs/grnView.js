var grnno="";

$(document).ready(function () {
	grnno=getUrlParameter("grnno");

    $.ajax({
      type: "GET",
      url: server_url + `grn/getByGrnNo/${grnno}`,
      headers: authHeader,
      success: function (response) {
        
        console.log(response);

		var data = response.payload


		$("#grnno").val(data.grnno);
		$("#poval").val(data.purchaseResponseDto.poNo);

 		$("#txtVendor").val(data.purchaseResponseDto.vendor);
 		
		$("#purchaseDate").val(data.purchaseResponseDto.poDate);

		$("#challanNo").val(data.challanno);
		$("#vaicalNo").val(data.vaicalno);
		$("#personName").val(data.personname);
		$("#inDate").val(data.indate);


		/*$("#poidval").val(data.purchaseResponseDto.id);
		
		$("#inidval").val(data.id);*/
		

        for (i = 0; i < data.grnDetailItemDtos.length; ++i) {
			
			var productData = data.grnDetailItemDtos[i]
			
			var totalrecivedquantity = productData.receivedquantity - productData.rejectedquantity 
			
			$("#tableBody").append('<tr class="table-row"> '
			   + ' <td><input type="text" id="rmname"  class="form-input form-control " value="'+productData.rawmaterial.name+'" disabled> ' 
			//   + '     <input type="text" id="rmid"  class="form-input form-control "  value="'+productData.rawmaterial.id+'" disabled> ' 
			  // + '     <input type="text" id="itemPOId"  class="form-input form-control "  value="'+productData.id+'" disabled>
			   + ' </td> '
			   + ' <td><input type="text" id="poQty"  class="form-input form-control " value="'+productData.poquantity+'" disabled></td> '
			   + ' <td><input type="text" id="receivedQty"  class="form-input form-control " value="'+productData.receivedquantity+'" disabled></td> '
			   + ' <td><input type="text" id="rejectedQty"  class="form-input form-control  " value="'+productData.rejectedquantity+'" disabled></td> '
    		   + ' <td><input type="text" id="totalQtyReceived"  class="form-input form-control " value="'+totalrecivedquantity+'" disabled></td> '
        	   + ' <td><input type="text" id="Remark"  class="form-input form-control " value="'+productData.remarks+'" disabled></td> '
			+ ' </tr> ');
        }
        
      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  });
   
   
