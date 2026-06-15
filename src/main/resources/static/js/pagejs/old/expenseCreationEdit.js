  var local = getUrlParameter("id");
$(document).ready(function () {
	
	var optionsDataCategory="";
	var optionsDataForTax="";
	var optionsDataCust="";
	

	 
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
		    	  $('#editPaymentMethod').append(`<option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>`);
		      }
		      
		      
		      
		      //get details by expense ID
		      
		   //   var local = localStorage.getItem("dataId");
		      console.log("local"+local);
		      
		 	 $.ajax({
				    type: 'GET',
				    url: server_url + `expense/getExpenseInfoByExpenseID/${local}`,
				    enctype: 'multipart/form-data',
				    headers: authHeader,
				    processData: false,
				    contentType: false,
				    data: null,
				    success: function (response) {
				    	
				    	console.log("I am in edit expense")
				    	console.log("re", response);
				    	console.log(response.payload.vendorInfo.vendorFirstName);
				      $('#editPayee').val(response.payload.vendorInfo.vendorFirstName +" "+ response.payload.vendorInfo.vendorLastName);
				      $('#editPaymentDate').val(response.payload.expenseDate);
				      $('#editPaymentMethod').val(response.payload.vendorInfo.paymentMethodID);
				      $('#editPaymentAccount').val(response.payload.paymentAccount);
				      $('#expenseId').val(response.payload.expenseID);
				      
				      $('#vendorId').val(response.payload.vendorInfo.vendorID);
				      $('#referenceNo').val(response.payload.referenceNo);
				      $('#editMemo').val(response.payload.memo);
				      console.log("expenseee"+response.payload.expenseID);
				      
				      $("#editSubTotalCalc").text(response.payload.subTotal);
			          $("#editTotalCalc").text(response.payload.totalAmount);
			          $("#editRoundoffCalc").text(response.payload.roundOffAmount);
			          
				      
				      
			    		
				        for ( i = 0; i < response.payload.expenseItemList.length; ++i ) {
				        	
				        	if(i == "0"){
				        	
					    	$('#editTbody').append(`<tr>
					   			 	
					   			 	
					   		<tr>
									    <td><select class="form-control editCategoryInput1" id="editCategoryInput1">
									    <option value="" selected>Select</option>`+optionsDataCategory+`</select></td>
									    <td><input type="text" class="form-control editDescInput1" id="editDescInput1"></td>
									    <td><input type="text" class="form-control editAmountInput1" id="editAmountInput1"></td>
									    <td><select class="form-control editTaxInput1" id="editTaxInput1">
									    <option value="" selected>Select</option>`+optionsDataForTax+`</select></td>
									    <td><select class="form-control customerInputSelect editCustomerInput1" id="editCustomerInput1">
									    <option value="NA" selected>Select</option>`+optionsDataCust+`</select></td>
									    <td><span class="serviceAmountWithGst editServiceAmountWithGst1" id="editServiceAmountWithGst1"></span></td>
									    <td><a id="editAddMore" ><img  src="static/images/plus2.png" ></a></td>
							</tr>` );
				        	}else{
				        		
						    	$('#editTbody').append(`<tr>
						   			 	
						   			 	
								   		<tr>
												    <td><select class="form-control editCategoryInput1" id="editCategoryInput1">
												    <option value="" selected>Select</option>`+optionsDataCategory+`</select></td>
												    <td><input type="text" class="form-control editDescInput1" id="editDescInput1"></td>
												    <td><input type="text" class="form-control editAmountInput1" id="editAmountInput1"></td>
												    <td><select class="form-control editTaxInput1" id="editTaxInput1">
												    <option value="" selected>Select</option>`+optionsDataForTax+`</select></td>
												    <td><select class="form-control customerInputSelect editCustomerInput1" id="editCustomerInput1">
												    <option value="NA" selected>Select</option>`+optionsDataCust+`</select></td>
												    <td><span class="serviceAmountWithGst editServiceAmountWithGst1" id="editServiceAmountWithGst1"></span></td>
												    <td><img src="static/images/delete.png" alt="deleteLogo" id="delRow1" class="Delete-logo delcal deleteBtn1"></td>
										</tr>` );
				        		
				        		
				        	}				        	
				        	
				        	$('.editCategoryInput1').eq(i).val(`${response.payload.expenseItemList[i].categoryID}`);
				            $('.editDescInput1').eq(i).val(`${response.payload.expenseItemList[i].description}`);
				            $('.editAmountInput1').eq(i).val(`${response.payload.expenseItemList[i].amount}`);
				            $('.editTaxInput1').eq(i).val(`${response.payload.expenseItemList[i].gstID}`);
				            $('.editCustomerInput1').eq(i).val(`${response.payload.expenseItemList[i].customerMasterResponseDto.customerId}`);
				            $('.editServiceAmountWithGst1').eq(i).text(`${response.payload.expenseItemList[i].serviceAmountWithGst}`);
				           // $('.editTotal').eq(i).val(`${response.payload.creditNoteServiceResponseDtos[i].serviceAmountWithGst}`);

				        }
				    },

				  })
		      
		    },
		    error: function (error) {
		      console.log(error);
		    }
		  })
		  
		 $("#editTbody").on("click", "#delRow1", function(event) {
			 $(this).closest("tr").remove();
			 //counter -= 1
		 });
	 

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
		    	  $('#editCategoryInput1').append(`<option value="${response.payload[i].expenseCategoryID}">${response.payload[i].expenseCategoryName}</option>`);
		    	  optionsDataCategory=optionsDataCategory+`<option value="${response.payload[i].expenseCategoryID}">${response.payload[i].expenseCategoryName}</option>`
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
			    	  $('#taxTnput1').append(`<option value="${response.payload[i].gstId}">${response.payload[i].percentValue}</option>`);
			    	  optionsDataForTax=optionsDataForTax+`<option value="${response.payload[i].gstId}">${response.payload[i].percentValue}</option>`
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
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
			      //console.log(response);
			      for ( i = 0; i < response.payload.length; ++i ) {
			    	  $('#editCustomerInput1').append(`<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`);
			    	  optionsDataCust=optionsDataCust+`<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`
			      }
			    },
			    error: function (error) {
			      console.log(error);
			    }
			  })
			  
			  
			  
			  //code for add more button
			  
$(function() {
		
		var counter = 2;
		//$("#editAddMore").on("click", function(event){
	    $("table").on("click", "#editAddMore", function (event) {
		event.preventDefault();
 		
	    var newRow = $("<tr>");
	    var cols = '';
	    
	    // Table columns
	    /*cols += '<th id="tdId">' + counter + "</th>";*/   
	    cols += `<td><select class="form-control editCategoryInput1" id="editCategoryInput1">
	    <option value="" selected>Select</option>`+optionsDataCategory+`</select></td>`;
	    cols += `<td><input type="text" class="form-control editDescInput1" id="editDescInput1"></td>`;
	    cols += `<td><input type="text" class="form-control editAmountInput1" id="editAmountInput1"></td>`;
	    cols += `<td><select class="form-control editTaxInput1" id="editTaxInput1">
	    <option value="" selected>Select</option>`+optionsDataForTax+`</select></td>`;
	    cols += `<td><select class="form-control customerInputSelect editCustomerInput1" id="editCustomerInput1">
	    <option value="" selected>Select</option>`+optionsDataCust+`</select></td>`;
	    cols += `<td><span class="serviceAmountWithGst editServiceAmountWithGst1" id="editServiceAmountWithGst1"></span></td>`;
	   // cols += `<td><input type="text" id="editTotal" class="form-input form-control editTotal" disabled></td>`;
	    cols += `<td><img src="static/images/delete.png" alt="deleteLogo" id="delRow" class="Delete-logo delcal deleteBtn1"></td>`;
	        
	    // Insert the columns inside a row
	    newRow.append(cols);

	    // Insert the row inside a table body
	    $("#editTbody").append(newRow);

	    counter++;

      	// Remove row when delete btn is clicked        
		 $("#editTbody").on("click", "#delRow", function(event) {
			 $(this).closest("tr").remove();
			 //counter -= 1
		 });
      
      
	})
	
  })
  

		
  		//update the credit note api
		  
        $("#editExpense").on("submit", function(e){
   	   e.preventDefault();
   	   
   	   
   	 var array = [];
   	   	   
   	 var headers =["category","description","amount","tax","customer","serviceAmountWithGst"];
   	   	    
   	 var cnt=1;  
   	  
   	  
   	   $('#expenseCreationEdit tr').has('td').each(function() {
   		    console.log("in tr");
   	        var arrayItem = {};
   	        
   	        
   	        $('td', $(this)).each(function(index, item) {
   	        	
   	        	console.log("in table data"  +index + "---"+  $(item).val());
   	            if(index == "0"){
   	            	
   	            	console.log("in td 000--"  + $(item).find("option:selected").val() );
   	            	var selected = $(item).find("option:selected").val();
   	
   	        		arrayItem[headers[index]] = $(item).find("option:selected").val();

   	           			
   	            }if( index == "3"){

       	        		arrayItem[headers[index]] = $(item).find("option:selected").val();

   	            }if( index == "4"){

   	        		arrayItem[headers[index]] = $(item).find("option:selected").val();

	            }if( index == "5"){

   	        		arrayItem[headers[index]] = $(item).find('span').text();

	            }
   	            if(index != "0" && index != "3" && index != "4" && index != "5"){
   	            	
   	            	arrayItem[headers[index]] = $(item).find('input').val();
   	            	
   	            	
   	            }
   	        	//console.log("TD arrayitem=" + arrayItem);
   	        });
   	        
   	        //console.log("testingggg--"+JSON.stringify(arrayItem));
   	        array.push(arrayItem);
   	        
   	        cnt++;
   	           
   	    });
   	   
   	   console.log("Array valuess===",JSON.stringify(array))
   	   

   	   

				if(ValidateCategory())
					if(ValidateDesc())
						if(ValidateAmt())
							if(NumberValidationForAmount())
								if(ValidateTax())
									if(ValidateCustomer())
				
				{
						
						var add_form_data={
								
								"expenseID":$('#expenseId').val(),
								"referenceNo":$('#referenceNo').val(),
								"vendorName":$('#vendorId').val(),
							    "paymentDate":$('#editPaymentDate').val(), 
							    //"paymentDate":"25-02-2023",
							    "paymentMethod":$('#editPaymentMethod').val(),
							    "paymentAccount":$('#editPaymentAccount').val(),
							    "subTotal":$('#editSubTotalCalc').text(),
							    "totalAmount":$('#editTotalCalc').text(),
							    "roundOffAmount":$('#editRoundoffCalc').text(),
							    "memo":$('#editMemo').val(),
							    "expenseItemListIncomingDtos":array,
							
						}
						

							
						$.post({
							url: server_url + `expense/updateExpense`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								
								//console.log("CUST" +$('#customerName').val());
								console.log("i am in update success");
								console.log(response);
								if(response.status == "OK") {
									
							    	 $( "#success_block").empty();
									 $( "#success_block").show();
									 $( "#success_block").append('Form Submitted successfully !');
									 setTimeout(function(){ $( "#success_block").hide(); }, 3000);
								 setTimeout(function(){ window.location.href = contextPath + `/expenseCreation`;}, 1000);
	
									//window.location.href = "http://localhost:8080/invoicingweb/expenseCreation";
								}								 
							    
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
							}
							else{
					   	  		console.log("Error !!!");
					     	} 
						}
							
							
					});	
											
		}
			
	})
		
})

//calculation part
	$(document).on('change', '.editAmountInput1', function() {
		//alert( "amount " + $(this).val() );
		var currentRow=$(this).closest("tr");
		calculate(currentRow);
		
	});

	$(document).on('change', '.editTaxInput1', function() {
		//alert( "tax " + $(this).val() );
		var currentRow=$(this).closest("tr"); 
		calculate(currentRow);
		//calculate($(this));
		
	});
	
	$(document).on('click', '.delcal', function() {
		
		//alert("hi");
		//alert( "Rate " + $(this).val() );
		var currentRow=$(this).closest("tr"); 
		calculate(currentRow);
		//calculate($(this));
		
	});
	

	function calculate(currentRow)
	{
			
			var amount =currentRow.find('td:eq(2) input').val();
			console.log("amountt"+amount);
			
			var tax=currentRow.find('td:eq(3) option:selected').text();
		
			var taxAmount=(amount * parseFloat(tax)/100);
			console.log("taxAmount=" + taxAmount);
			
			var total =  parseFloat(taxAmount)+ parseFloat(amount);
			console.log("tota is:"+ total);
			
			  if (isNaN(total)) total = ""; {
				  
				  currentRow.find('td:eq(5) span').text(total);
				 
				 } 
/*				if (isNaN(total)) total = ""; {
				
				  currentRow.find("td:eq(8) input").val(total);
				 }   */  

			
			
			var subTotal = 0;
			var total =0;
			
		$(".editServiceAmountWithGst1").each(function() {
			
			var lineWiseTotal = $(this).text()
			//console.log("lineWiseTotal-"+lineWiseTotal);
			subTotal = lineWiseTotal.split(",");
			
			subTotal.forEach(function(value) {
				  total += Number(value);
				});
				
			//console.log("The total is: " + total);
			var formattedNumber = total.toFixed(2);
			
			 //document.getElementById("editSubTotalCalc").text = total;
			 var mySpanSubtotal = document.getElementById("editSubTotalCalc");
			 mySpanSubtotal.textContent = formattedNumber;
			 
			 var mySpanTotal =document.getElementById("editTotalCalc");
			 mySpanTotal.textContent = formattedNumber;
			 
			 var roundOff = document.getElementById("editRoundoffCalc");
			 roundOff.textContent = Math.round(formattedNumber);
			 
			
		 });
		
		//for total tax of all rows

/*
		var subTax  =0;
		var totalTax=0;

		$(".editTaxInput1").each(function(){

			var lineWiseTax= $(this).val()
			alert(lineWiseTax);
			var taxInPercent= parseFloat(lineWiseTax)/100;

			subTax = taxInPercent.split(",");

			subTax.forEach(function(value){

				totalTax += Number(value);
			});

			 document.getElementById("editTotalTaxCalc").value = totalTax;

		});*/
		
	}
	
	//validations
	function ValidateCategory()
	{
		console.log("hey")
		$(".editCategoryInput1").each(function() {
			
			console.log("in CAT NAMEE");
			console.log("Val in service function-"+$(this).val()+"-");
			 if(NotAllowedNullVal1($(this).val(), "Category", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	
	function ValidateDesc()
	{
		console.log("hey")
		$(".editDescInput1").each(function() {
			
			console.log("in CAT NAMEE");
			console.log("Val in service function-"+$(this).val()+"-");
			 if(NotAllowedNullVal1($(this).val(), "Description", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	function ValidateAmt()
	{
		console.log("hey")
		$(".editAmountInput1").each(function() {
			
			console.log("in CAT NAMEE");
			console.log("Val in service function-"+$(this).val()+"-");
			 if(NotAllowedNullVal1($(this).val(), "Amount", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	function ValidateTax()
	{
		console.log("hey")
		$(".editTaxInput1").each(function() {
			
			console.log("in CAT NAMEE");
			console.log("Val in service function-"+$(this).val()+"-");
			 if(NotAllowedNullVal1($(this).val(), "Tax", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	function ValidateCustomer()
	{
		console.log("hey")
		$(".editCustomerInput1").each(function() {
			
			console.log("in CAT NAMEE");
			console.log("Val in service function-"+$(this).val()+"-");
			 if(NotAllowedNullVal1($(this).val(), "Customer", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	function NumberValidationForAmount()
	{
		
		$(".editAmountInput1").each(function() {
			
			//console.log("Val in QTY function-"+$(this).val()+"-")
			 
				 if(numberValidation($(this).val(), "Amount", "#error_block"))
		     {
		    	flag=true; 
		    	//console.log("iff-----");
		     }
			 else
			 {
				 flag=false;
				 return flag;
				 //console.log("else-----");
			 }
		 });
		return flag;
	}
	
	
	
	