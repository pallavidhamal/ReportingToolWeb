$(document).ready(function () {		
	 // payment method dropdown from api
	 $.ajax({
		    type: 'GET',
		    url: server_url + 'paymentMethod/getAllPaymentMethodList',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      //console.log(response);
		      for ( i = 0; i < response.payload.length; ++i ) {
		    	  $('#paymentMethod').append(`<option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>`);
		      }
		    },
		    error: function (error) {
		      console.log(error);
		    }
		  })
		  
	// payee dropdown from api
	 $.ajax({
		    type: 'GET',
		    url: server_url + 'vendorMaster/getAllVendorList',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      //console.log(response);
		      for ( i = 0; i < response.payload.length; ++i ) {
		    	  $('#payee').append(`<option value="${response.payload[i].vendorID}">${response.payload[i].companyName}</option>`);
		      }
		    },
		    error: function (error) {
		      console.log(error);
		    }
		  })
	
	// calculation of first static input
	$('#amountInput1, #taxTnput1').on('change', function(){
		let amountInput = $('#amountInput1').val();
		let taxTnput1 = $('#taxTnput1 option:selected').text();
		let serviceAmountWithGstVal = (parseFloat(amountInput) * parseFloat(parseFloat(taxTnput1))/100)+parseFloat(amountInput);
		
		if (isNaN(serviceAmountWithGstVal)) serviceAmountWithGstVal = ""; {
			  
			$('#serviceAmountWithGst1').text(serviceAmountWithGstVal);
			 
		}
		
		calculateTotal();
	})
	
	// adding form rows to table
	var counter = 2;
	$("#addMore").on('click', function(){
		//$('#expenseCreationAdd tbody tr:last td:last').replaceWith('<td></td>');
		$('#expenseCreationAdd tbody').append(`<tr data-id="${counter}">
									    		<td><select class="form-control customerInputSelect" id="categoryInput${counter}">
									    		<option value="" selected>Select</option></select></td>
									    		<td><input type="text" class="form-control" id="descInput${counter}"></td>
									    		<td><input type="text" class="form-control" data-id="${counter}" id="amountInput${counter}"></td>
									    		<td><select class="form-control" id="taxTnput${counter}" data-id="${counter}"></select></td>
									    		<td><select class="form-control customerInputSelect" id="customerInput${counter}"><option value="NA">Select</option></select></td>
									    		<td><span class="serviceAmountWithGst" id="serviceAmountWithGst${counter}"></span></td>
									    		<td><a href="#" class="delete-row deleteBtn1" id="deleteRow" data-id="${counter}"><img src="static/images/delete.png" alt="delete"></a></td>
									    	</tr>`);
		
		// calculation of dynamic inserted inputs
		$(`#amountInput${counter}, #taxTnput${counter}`).on('change', function(){
			let dataIdCalc = $(this).attr('data-id');
			let amountInput = $(`#amountInput${dataIdCalc}`).val();
			let taxTnput1 = $(`#taxTnput${dataIdCalc} option:selected`).text();
			let serviceAmountWithGstVal = (parseFloat(amountInput) * parseFloat(taxTnput1)/100)+parseFloat(amountInput);
			if (isNaN(serviceAmountWithGstVal)) serviceAmountWithGstVal = ""; {
				  
				$(`#serviceAmountWithGst${dataIdCalc}`).text(serviceAmountWithGstVal);
				 
			} 
			
			calculateTotal();
		})
		
		
		// customer dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'customerMaster/getAllCustomerInfoDetails',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      console.log("tempres",response);
			      for ( i = 0; i < response.payload.length; ++i ) {
			    	  $(`#customerInput${counter - 1}`).append(`<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
			  })
			 
		// category dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'categoryMaster/getAllExpenseCategoryList',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
			    	  $(`#categoryInput${counter - 1}`).append(`<option value="${response.payload[i].expenseCategoryID}">${response.payload[i].expenseCategoryName}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
		 })
		 
		 // tax dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'gstMaster/getAllGstInfoDetails',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
				 var gstVal=`${response.payload[i].percentValue} ${response.payload[i].description}`;
			    	  $(`#taxTnput${counter - 1}`).append(`<option value="${response.payload[i].gstId}">${gstVal}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
		 })
			 
		 
		 
		counter++;
	})	
	
	// calculate total and subtotal
	let totalArr = [];
	function calculateTotal(){
		
		let serviceAmountWithGstLength = $('.serviceAmountWithGst').length;
		for(i=1; i<=serviceAmountWithGstLength; i++){
			totalArr[i - 1] = ($(`#serviceAmountWithGst${i}`).text());
			var sum = totalArr.reduce((pv,cv)=>{
				   return pv + (parseFloat(cv)||0);
			},0);
			$('#subTotalCalc').text(sum.toFixed(2));
			$('#totalCalc').text(sum.toFixed(2));
			$('#roundoffCalc').text(sum.toFixed(0));
		}
	}
	
		 // customer dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'customerMaster/getAllCustomerInfoDetails',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
			    	  $(`#customerInput1`).append(`<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
		 })
		 
		 
		 // category dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'categoryMaster/getAllExpenseCategoryList',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
			    	  $(`#categoryInput1`).append(`<option value="${response.payload[i].expenseCategoryID}">${response.payload[i].expenseCategoryName}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
		 })
		 
		 
		 // tax dropdown from api
		 $.ajax({
			    type: 'GET',
			    url: server_url + 'gstMaster/getAllGstInfoDetails',
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
				var gstVal=`${response.payload[i].percentValue} ${response.payload[i].description}`
			    	  $(`#taxTnput1`).append(`<option value="${response.payload[i].gstId}">${gstVal}</option>`);
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
		 })
			  
	
	// delete row
	$("table").on("click", "#deleteRow", function (event) {
		$(this).closest("tr").remove();
		counter -= 1;
		let deleteRowId =  $(this).attr('data-id') - 1;
		totalArr.splice(deleteRowId, 1);
		calculateTotal();
	});
	
	
	// form submit
	$('#newExpense').on('submit',function(e){
		e.preventDefault(); 
		finalSubmit()		
		
	})
	
	function finalSubmit(){
		//validation
		if(NotAllowedNullVal($("#payee"), "Payee", "#error_block"))
            if(NotAllowedNullVal($("#paymentDate"), "Payment Date", "#error_block"))
            	if(NotAllowedNullVal($("#paymentMethod"), "Payment Method", "#error_block"))
                {
            		arrayValidate()
                }
		
		function arrayValidate(){
			let trTotal = $('#expenseCreationAdd tbody tr').length;
			for(let i=1; i<=trTotal; i++){
				if(NotAllowedNullVal($(`#categoryInput${i}`), "Category", "#error_block"))
					if(NotAllowedNullVal($(`#descInput${i}`), "Description", "#error_block"))
						if(NotAllowedNullVal($(`#amountInput${i}`), "Amount", "#error_block"))
						if(numberValidation($(`#amountInput${i}`).val(), "Amount", "#error_block"))
							if(NotAllowedNullVal($(`#taxTnput${i}`), "Tax", "#error_block"))
								//if(NotAllowedNullVal($(`#customerInput${i}`), "Customer", "#error_block"))
									if(i == trTotal){						
										finalFormSubmit()
									}
					
			}
		}		
		
		
		function finalFormSubmit(){
			// push value to array
			let trLength = $('#expenseCreationAdd tbody tr').length;
			var expenseItemListIncomingDtos = [];

			for(let i=1; i<=trLength; i++){
				expenseItemListIncomingDtos.push({
				            "customer": $(`#customerInput${i}`).val(),
				            "category": $(`#categoryInput${i}`).val(),
				            "description": $(`#descInput${i}`).val(),
				            "amount": $(`#amountInput${i}`).val(),
				            "tax": $(`#taxTnput${i}`).val(),
				            "serviceAmountWithGst": $(`#serviceAmountWithGst${i}`).text()
				})
			}
			
			// final data to submit
			let finalFormData = {
					"vendorName": $('#payee').val(),
				    "paymentDate": $('#paymentDate').val(),
				    "paymentMethod": $('#paymentMethod').val(),
				    "paymentAccount": $('#paymentAccount').val(),
				    "roundOffAmount": $('#roundoffCalc').text(),
				    "subTotal": $('#subTotalCalc').text(),
				    "totalAmount": $('#totalCalc').text(),
				    "memo": $('#memo').val(),
				    "expenseItemListIncomingDtos": expenseItemListIncomingDtos
			}
			console.log("finalFormData = ",finalFormData);
			//form data submit to api
			$.post({
				url: server_url + "expense/createNewExpense",
			 	contentType: "application/json",
			 	headers: authHeader,
				data : JSON.stringify(finalFormData),
				success : function(response) {
					console.log("Calling",response);
					if(response.status == "CREATED") {
						
				    	 $( "#success_block").empty();
						 $( "#success_block").show();
						 $( "#success_block").append('Form Submitted successfully !');
						 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
					 setTimeout(function(){ window.location.href = contextPath + `/expenseCreation`;}, 1000);

					}
				},
		        error: function (error) {
			 		console.log(error); 
			}
		});
			
		}
	}
	
	
	// calling preview modal
	/*$('#dummyPreviewBtn').on('click', function(){
		$('#previewModal').modal('show');
	})*/
	
})