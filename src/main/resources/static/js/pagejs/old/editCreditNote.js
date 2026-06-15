//var local = localStorage.getItem("dataId");
var local = getUrlParameter("id");
$(document).ready(function () {
	var optionsData = "";
	var optionsDataForTax = "";
	var myInvoices = [];

	//customer name dropdown
	$.ajax({
		type: "GET",
		url: server_url + `customerMaster/getAllCustomerInfoDetails`,
		enctype: "multipart/form-data",
		headers: authHeader,
		processData: false,
		contentType: false,
		data: null,
		success: function (response) {
			for (i = 0; i < response.payload.length; ++i) {
				$("#editCustomerName").append(
					`<option value="${response.payload[i].customerId}">${response.payload[i].companyName}</option>`
				);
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

	//preselected customer and cust details

	//for service and tax dropdown

	function getCategory() {
		$.ajax({
			type: "GET",
			url: server_url + `serviceMaster/getAllServiceInfo`,
			enctype: "multipart/form-data",
			headers: authHeader,
			processData: false,
			contentType: false,
			data: null,
			success: function (response) {
				for (i = 0; i < response.payload.length; ++i) {
					$("#editcategoryName").append(
						`<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`
					);
					optionsData =
						optionsData +
						`<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`;
				}

				
				$.ajax({
					type: "GET",
					url:
						server_url +
						`creditNote/getCreditNoteDetailsByCreditNoteID/${local}`,
					enctype: "multipart/form-data",
					headers: authHeader,
					processData: false,
					contentType: false,
					data: null,
					success: function (response) {
						//console.log("I am in edit Credit Note");
						console.log("++++++re", response);

						var optionValue = $(
							"#editCustomerName option:contains(" +
							response.payload.customerCompanyName +
							")"
						).val();
						//console.log("optionValue"+optionValue);
						$("#editCustomerName").val(optionValue);
						$("#editSubTotal").val(response.payload.subTotal);
						$("#editTotal2").val(response.payload.totalAmount);
						$("#creditNoteId").val(response.payload.creditNoteID);
						/*$("#igst").val(response.payload.igstAmount);
						  $("#cgst").val(response.payload.cgstAmount);
						  $("#sgst").val(response.payload.sgstAmount);*/

						var InvoiceResponseDtos = [];
						InvoiceResponseDtos = response.payload.customerInvoiceResponseDtos;
						//console.log("customerInvoiceResponseDtos==" + InvoiceResponseDtos);
						//var InvoiceResponseDtos = [{ "Result": "True", "isAdmin": "True", "CustomerCode": "02184", "CompanyCode": "1" }];

						$(InvoiceResponseDtos).each(function (index, item) {
							// each iteration
							var result = item.invoiceID;
							//alert(result );
							myInvoices.push(result);
						});

						//alert(myInvoices)

						var CustId = response.payload.customerID;
						console.log("custttt" + CustId);
						// var customerGstin = "";
						var currentRow = $(this).closest("tr");
						$.ajax({
							type: "GET",

							url:
								server_url +
								`customerMaster/getCustomerInfoDetailsByCustomerId/${CustId}`,
							enctype: "multipart/form-data",
							processData: false,
							contentType: false,
							data: null,
							success: function (response) {
								//     console.log("InfoDetailsByCustomerId", response);
								customerGstin = response.payload.gstin;
								//console.log("customerGstin", customerGstin);
								customerID = response.payload.customerId;
								//console.log("customerID", customerID);
								//console.log("customer email id"+ response.payload.emailId);
								//$("#creditDate").val(response.payload.invoiceDate);

								$("#editCustomerEmail").val(response.payload.emailId);
								$("#editBillingAdd").val(response.payload.billingAddress);

								//validateGST
								function validateGST() {
									//alert("in validate")
									$("#sgstdiv").remove();
									$("#cgstdiv").remove();
									$("#igstdiv").remove();

									let first_two_digits_com = Number(
										String(companyGstin1).slice(0, 2)
									);
									let first_two_digits_cust = Number(
										String(customerGstin).slice(0, 2)
									);
									console.log("first_two_digits_com" + first_two_digits_com);
									console.log("first_two_digits_cust" + first_two_digits_cust);
									if (first_two_digits_com == first_two_digits_cust) {
										$("#calculation").append(
											`<div class="md-3 m-2  d-flex" id="sgstdiv">
                                                                <label class="form-label calc_lable" >SGST</label>&nbsp;
                                                                <input type="text" id="sgst" class=" form-input form-control sgst" disabled />
                                                       </div>` +
											`<div class="md-3 m-2  d-flex" id="cgstdiv">
                                                            <label class="form-label calc_lable" >CGST</label>&nbsp;
                                                            <input type="text" id="cgst" class=" form-input form-control cgst" disabled />
                                                       </div>`
										);
									} else {
										//show IGST
										// alert("not equal");
										$("#calculation")
											.append(`<div class="md-3 m-2  d-flex" id="igstdiv">
                                                                     <label class="form-label calc_lable" >IGST</label>&nbsp;
                                                                     <input type="text" id="igst" class=" form-input form-control" disabled />
                                                                 </div>`);
									}
								}
								validateGST();

								//--------------------

								//calc gst
								calculateGst(currentRow);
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

						console.log(response.payload.creditNoteServiceResponseDtos.length);

						for (
							i = 0;
							i < response.payload.creditNoteServiceResponseDtos.length;
							++i
						) {
							if(i == "0"){
							
							
							$("#editTBody").append(
								`<tr>
                                                
                                                
                                                <td><select name="titles" id="editcategoryName"  class="form-input form-control editcategoryName">
                                                <option value="">Select</option>` +
								optionsData +
								`</select></td>
                                                <td><input type="text" id="editDesc" class="form-input form-control editDesc"></td>
                                                <td><input type="text" id="editQty" class="form-input form-control editQty" ></td>
                                                <td><input type="text" id="editRate" class="form-input form-control editRate"></td>
                                                <td><input type="text" id="editAmt" class="form-input form-control editAmt" disabled></td>
                                                <td><select name="titles" id="editTax"  class="form-input form-control editTax" >
                                                <option value="">Select</option>
                                            ` +
								optionsDataForTax +
								`</select></td>
                                                <td><input type="text" id="editTotal" class="form-input form-control editTotal" disabled></td>
                                            <td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>
                                                <td> <img src="static/images/plus.png" id="editAddmorebtn" alt="deleteLogo">   </td>
                                        </tr>`
							);
							}else{
								
								$("#editTBody").append(
										`<tr>
		                                                
		                                                
		                                                <td><select name="titles" id="editcategoryName"  class="form-input form-control editcategoryName">
		                                                <option value="">Select</option>` +
										optionsData +
										`</select></td>
		                                                <td><input type="text" id="editDesc" class="form-input form-control editDesc"></td>
		                                                <td><input type="text" id="editQty" class="form-input form-control editQty" ></td>
		                                                <td><input type="text" id="editRate" class="form-input form-control editRate"></td>
		                                                <td><input type="text" id="editAmt" class="form-input form-control editAmt" disabled></td>
		                                                <td><select name="titles" id="editTax"  class="form-input form-control editTax" >
		                                                <option value="">Select</option>
		                                            ` +
										optionsDataForTax +
										`</select></td>
		                                                <td><input type="text" id="editTotal" class="form-input form-control editTotal" disabled></td>
		                                            <td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>
		                                                <td><img src="static/images/delete.png" alt="deleteLogo" class="Delete-logo delcal deleteBtn1" id="deleteRow"></td>
		                                        </tr>`
									);
								
							}

							var service = `${response.payload.creditNoteServiceResponseDtos[i].serviceID}`;
							var tax = `${response.payload.creditNoteServiceResponseDtos[i].gstID}`;
							/*console.log("serviceIDD--"+service);
												  console.log("tax--"+tax);
												  console.log("===", `${response.payload.creditNoteServiceResponseDtos[i].gstID}`);*/

							$(".editcategoryName")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].serviceID}`
								);
							$(".editDesc")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].description}`
								);
							$(".editQty")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].quantity}`
								);
							$(".editRate")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].rate}`
								);
							$(".editAmt")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].amount}`
								);
							$(".editTax").eq(i).val(tax);
							$(".editTotal")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].serviceAmountWithGst}`
								);

							$(".taxAmt")
								.eq(i)
								.val(
									`${response.payload.creditNoteServiceResponseDtos[i].gstAmount}`
								);
						}

						$("#editTBody").on("click", "#deleteRow", function (event) {
							$(this).closest("tr").remove();
							//counter -= 1
						});

						//link invoice

						/*					$('#tBodyOfInvoiceOfEdit').empty();
											$('#tBodyOfInvoiceOfEdit').append(`<h5 class="invoice-heading">To Link Invoice</h5>`);
											for ( i = 0; i < response.payload.customerInvoiceResponseDtos.length; ++i ) {
													console.log("in looop");	        	
												$('#tBodyOfInvoiceOfEdit').append(`
												<div class="col-md-3 invoice-frame  invoice">
												<label class="invoice-label">Select:</label>
												<input type="checkbox" id="checkboxId" class="invoice-val checkboxId"> <br>
												<label class="invoice-label">Invoice Number:</label>
												<span id="invoiceNo" class="invoice-val invoiceNo"></span> <br>
												<label class="invoice-label">Amount:</label>
												<span id="amountt" class="invoice-val amountt"></span> <br>
												<label class="invoice-label">Invoice Date:</label>
												<span id="invoiceDate" class="invoice-val invoiceDate"></span> <br>
												</div>&nbsp;&nbsp;`);
											    
												$('.checkboxId').prop('checked', true).eq(i).val(`${response.payload.customerInvoiceResponseDtos[i].invoiceID}`);
												$('.amountt').eq(i).text(`${response.payload.customerInvoiceResponseDtos[i].totalAmount}`);
												$('.invoiceNo').eq(i).text(`${response.payload.customerInvoiceResponseDtos[i].invoiceNo}`);
												$('.invoiceDate').eq(i).text(`${response.payload.customerInvoiceResponseDtos[i].invoiceDate}`);
											    
											}*/

//date picker
						
						var selstart ="";
						var selend = "";
						var amountPendingFlag="Payment Completed";
										          					    	
						$(function() {

							$('input[name="daterange"]').daterangepicker({
						
								opens: 'left',
								locale: {
								format: 'DD-MM-YYYY'
								}
								}, function(start, end, label) {
										        		 
									selstart = start.format('YYYY-MM-DD');
									selend = end.format('YYYY-MM-DD');
										        		  
									console.log("A new date selection was made: " + start.format('YYYY-MM-DD') + ' to ' + end.format('YYYY-MM-DD'));
									});
							});
										        
							$('#daterange').on('change', function(){
										    		 
							//	alert("daterange walaah in edit"+$('#editCustomerName').val());
							//	alert(amountPendingFlag + selstart + selend);
								loadInvoice($('#editCustomerName').val(),amountPendingFlag,selstart ,selend );
										    		 
							})
										    	 					        
										 
					function loadInvoice(customerID, amountPendingFlag ,selstart, selend){
						

												var add_form_data={
														"customerID":`${CustId}`,
														"amountPendingFlag":"Payment Completed",
														"startDate":"2023-03-12",
														"endDate":"2023-03-17" ,
													
													}
														
													$.post({
														url: server_url + `reports/generateReportForInvoicePendingAndPaidAmountByDateRange`,
													 	contentType: "application/json",
													 	headers: authHeader,
														data : JSON.stringify(add_form_data),
														success : function(response) {
															console.log("i am in success");
															console.log(response);
															console.log("--response--"+ JSON.stringify(response));
														
															$('#tBodyOfInvoiceOfEdit').empty();
															
													        for ( i = 0; i < response.payload.length; ++i ) {
													        	
													        	console.log(`${response.payload[i].customerInvoiceID}`);
													             	
													        	$('#tBodyOfInvoiceOfEdit').append(`
															        	<div class="invoice-frame invoice">
										                        		<span id="invoiceDate" class="invoice-val invoiceDate"></span> 
										                        		<span id="invoiceNo" class="invoice-val invoiceNo"></span>
										                        		<input type="checkbox" id="checkboxId" class="invoice-val checkboxId"><br>
										                        		<span id="amountt" class="invoice-val amountt"></span><span class="invoice-val currency"></span> 
										                        		
										                        	</div>`);

													        	
													         	if( myInvoices.indexOf(`${response.payload[i].customerInvoiceID}`) !=-1)
													        	{
													        		//console.log("present");
													        		$('.checkboxId').prop('checked', true).eq(i).val(`${response.payload[i].customerInvoiceID}`);

													        	}else
													        		{
													        		//console.log("not present");

													        		}
													        	
													        	//console.log("in loop " + `${response.payload[i].customerInvoiceNo}`);
										                        $(".checkboxId")
									                            .eq(i)
									                            .val(`${response.payload[i].customerInvoiceID}`);
									                        $(".amountt")
									                            .eq(i)
									                            .text(`${response.payload[i].customerInvoiceAmount}`);
									                        $(".invoiceNo")
									                            .eq(i)
									                            .text(`${response.payload[i].customerInvoiceNo}`);
									                        $(".invoiceDate")
									                        	.eq(i)
									                        	.text(`${response.payload[i].invoiceDate}`);
									                        $(".currency")
									                        	.eq(i)
									                        	.text(`${response.payload[i].currency}`);
													           						    	   								            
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
									    	},
								       })
							        
							        
							    
							      },
							      
							         error: function (error) {
							           console.log(error);
							           if (error.responseJSON != undefined) {
							  	   console.log("error");
							          } else {
							        	  console.log("error");
							          }
							        }
							      });
										
							}					
	getCategory();
	//------
	var companyGstin = [];
	var companyGstin1 = "";
	$.ajax({
		type: "GET",
		url: server_url + `companyMaster/getAllCompanyDetails`,
		enctype: "multipart/form-data",
		headers: authHeader,
		processData: false,
		contentType: false,
		data: null,
		success: function (response) {
			console.log("company master all", response);
			for (i = 0; i < response.payload.length; ++i) {
				//console.log("re", `${response.payload[i].companyGstin}`);
				companyGstin.push(`${response.payload[i].companyGstin}`);
				companyGstin1 = `${response.payload[i].companyGstin}`;
				//console.log("companyGstin", companyGstin);
				// console.log("companyGstin1", companyGstin1);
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

	function calculateGst(currentRow) {
		var qty = currentRow.find("td:eq(2) input").val();
		var rate = currentRow.find("td:eq(3) input").val();
		var tax = currentRow.find("td:eq(5) option:selected").text();

		var amt = parseInt(qty) * parseInt(rate);
		console.log("amt " + amt);

		var subTax = 0;
		var total = 0;
		let first_two_digits_com = Number(String(companyGstin1).slice(0, 2));
		let first_two_digits_cust = Number(String(customerGstin).slice(0, 2));
		console.log("first_two_digits_com" + first_two_digits_com);
		console.log("first_two_digits_cust" + first_two_digits_cust);

		if (first_two_digits_com == first_two_digits_cust) {
			$(".taxAmt").each(function () {
				var lineWiseTotalTax = $(this).val() / 2;

				console.log("SPLIT TAXX" + lineWiseTotalTax);
				subTax = lineWiseTotalTax.toString().split(",");

				subTax.forEach(function (value) {
					total += Number(value);
				});

				console.log("The total is: " + total);
				var formattedNumber = total.toFixed(2);
				if (isNaN(formattedNumber)) formattedNumber = "";
				{
					document.getElementById("sgst").value = formattedNumber;

					document.getElementById("cgst").value = formattedNumber;
				}
			});
		} else {
			$(".taxAmt").each(function () {
				var lineWiseTotalTax = $(this).val();

				// console.log("SPLIT TAXX " + $(this).val());
				subTax = lineWiseTotalTax.toString().split(",");
				//  console.log("subTax subTax" + subTax);
				subTax.forEach(function (value) {
					total += Number(value);
				});

				console.log("The total is: " + total);
				var formattedNumber = total.toFixed(2);
				if (isNaN(formattedNumber)) formattedNumber = "";
				{
					document.getElementById("igst").value = formattedNumber;
				}
			});
		}
	}

	$(document).on(
		"change  mouseout",
		".editRate ,.editTax , .editQty",
		function () {
			//alert( "Rate " + $(this).val() );
			var currentRow = $(this).closest("tr");
			//calculate(currentRow);
			console.log("change ");
			calculateGst(currentRow);

			$(document).on("click mouseout", ".delcal", function () {
				var currentRow = $(this).closest("tr");
				calculateGst(currentRow);
			});
			//calculate($(this));
		}
	);

	//------

	function getTax() {
		$.ajax({
			type: "GET",
			url: server_url + `gstMaster/getAllGstInfoDetails`,
			enctype: "multipart/form-data",
			headers: authHeader,
			processData: false,
			contentType: false,
			data: null,
			success: function (response) {
				for (i = 0; i < response.payload.length; ++i) {
					var gstVal = `${response.payload[i].percentValue} ${response.payload[i].description}`;
					$("#editTax").append(
						`<option value="${response.payload[i].gstId}">${gstVal}</option>`
					);
					optionsDataForTax =
						optionsDataForTax +
						`<option value="${response.payload[i].gstId}">${gstVal}</option>`;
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

	getTax();

	//code for add more button
	$(function () {
		var counter = 2;
		//$("#editAddmorebtn").on("click", function (event) {
	    $("table").on("click", "#editAddmorebtn", function (event) {
			event.preventDefault();

			var newRow = $("<tr>");
			var cols = "";

			// Table columns
			/*cols += '<th id="tdId">' + counter + "</th>";*/
			cols +=
				`<td><select name="titles"  id="editcategoryName"   class="form-input form-control editcategoryName" >
            <option value="">Select</option>` +
				optionsData +
				`</select></td></td>`;
			cols += `<td><input class="form-input form-control editDesc" type="text" id="editDesc"></td>`;
			cols += `<td><input class="form-input form-control editQty" type="text" id="editQty"></td>`;
			cols += `<td><input class="form-input form-control editRate" type="text" id="editRate"></td>`;
			cols += `<td><input class="form-input form-control editAmt" type="text" id="editAmt" disabled ></td>`;
			cols +=
				`<td><select name="titles" id="editTax"  class="form-input form-control editTax">
            <option value="">Select</option>
            <option value="0">0</option>` +
				optionsDataForTax +
				`</select></td>`;
			cols += `<td><input type="text" id="editTotal" class="form-input form-control editTotal" disabled></td>`;
			cols += `<td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>`;
			cols += `<td><img src="static/images/delete.png" alt="deleteLogo" id="delRow" class="Delete-logo delcal deleteBtn1"></td>`;

			// Insert the columns inside a row
			newRow.append(cols);

			// Insert the row inside a table body
			$("#editTBody").append(newRow);

			counter++;

			// Remove row when delete btn is clicked
			$("#editTBody").on("click", "#delRow", function (event) {
				$(this).closest("tr").remove();
				counter -= 1;
			});
		});
	});

	//update the credit note api

	$("#editCreditNote").on("submit", function (e) {
		e.preventDefault();

		var array = [];

		var headers = [
			"service",
			"description",
			"quantity",
			"rate",
			"amount",
			"tax",
			"serviceAmountWithGst",
			"gstAmount",
		];

		var cnt = 1;

		$("#EditCreditNoteTable tr")
			.has("td")
			.each(function () {
				console.log("in tr");
				var arrayItem = {};

				$("td", $(this)).each(function (index, item) {
					console.log("in table data" + index + "---" + $(item).val());
					if (index == "0") {
						console.log("in td 000--" + $(item).find("option:selected").val());
						var selected = $(item).find("option:selected").val();

						arrayItem[headers[index]] = $(item).find("option:selected").val();
					}
					if (index == "5") {
						arrayItem[headers[index]] = $(item).find("option:selected").val();
					}
					if (index != "0" && index != "5") {
						arrayItem[headers[index]] = $(item).find("input").val();
					}
					//console.log("TD arrayitem=" + arrayItem);
				});

				console.log("testingggg--" + JSON.stringify(arrayItem));
				array.push(arrayItem);

				cnt++;
			});

		console.log("Array valuess", JSON.stringify(array));

		var checkedIds = [];
		var header = ["invoiceID"];

		$("input[type=checkbox]:checked").each(function () {
			console.log("in checkbox");
			var arrayItem = {};

			arrayItem[header] = $(this).val();

			checkedIds.push(arrayItem);
		});
		console.log("-----Checkidss------" + JSON.stringify(checkedIds));
		//console.log("-----Checkidss------"+checkedIds);

		if (
			NotAllowedNullVal($("#editCustomerName"), "Customer Name", "#error_block")
		)
			if (
				NotAllowedNullVal($("#editCustomerEmail"), "Email Id", "#error_block")
			)
				if (
					NotAllowedNullVal(
						$("#editBillingAdd"),
						"Billing Address",
						"#error_block"
					)
				)
					if (
						NotAllowedNullVal(
							$("#EditcreditDate"),
							"Credit Date",
							"#error_block"
						)
					)
						if (ValidateService())
							if (ValidateDesc())
								if (ValidateQty())
									if (NumberValidationForQty())
										if (ValidateRate())
											if (NumberValidationForRate())
												if (ValidateTax()) {
													var add_form_data = {
														customerID: $("#editCustomerName").val(),
														creditNoteID: $("#creditNoteId").val(),
														creditNoteDate: $("#EditcreditDate").val(),
														subTotal: $("#editSubTotal").val(),
														totalAmount: $("#editTotal2").val(),
														igstAmount: $("#igst").val(),
														cgstAmount: $("#cgst").val(),
														sgstAmount: $("#sgst").val(),
														creditsRemaining: "0",
														creditNoteDetailsIncomingDto: array,
														customerInvoiceIncomingDtos: checkedIds,
													};

													$.post({
														url:
															server_url +
															`creditNote/updateCreditNoteAndService`,
														contentType: "application/json",
														headers: authHeader,
														data: JSON.stringify(add_form_data),
														success: function (response) {
															//console.log("CUST" +$('#customerName').val());
															console.log("add_form_data", add_form_data);
															console.log(response);
															if (response.status == "OK") {
																console.log(
																	"------preview modal---------" +
																	response.payload.companyName
																);
																$("#editPreviewModal").modal({
																	backdrop: "static",
																	keyboard: false,
																});
																$("#custId").val(response.payload.customerID);
																//left side inputs
																$("#to").val(response.payload.toEmailID);
																$("#from").val(response.payload.fromEmailID);
																$("#bcc").val(response.payload.bccEmailID);
																$("#cc").val(response.payload.cc);
																$("#subject").val(response.payload.subject);
																$("#body").val(response.payload.mailBody);
																//right side inputs
																$("#fromCompanyName").text(
																	response.payload.companyName
																);
																$("#toMailId").text(response.payload.toEmailID);
																$("#creditNoteNo").text(
																	response.payload.customerCreditNoteNo
																);
																$("#companyName").text(
																	response.payload.companyName
																);
																$("#credNoteNo").text(
																	response.payload.customerCreditNoteNo
																);
																$("#cmpyName").text(
																	response.payload.companyName
																);
																$("#totalAmt").text(
																	response.payload.totalAmount
																);
																/*var custId = response.payload.customerID;
																		var creditNoteNo = response.payload.customerCreditNoteNo;*/
																//window.location.href = "http://localhost:8080/invoicingweb/creditNoteMaster";
															}
														},
														error: function (error) {
															console.log(error);
															if (error.responseJSON != undefined) {
																errmssge = error.responseJSON.status;
																console.log(
																	"Error responseJSON",
																	error.responseJSON
																);
															} else {
																console.log("Error !!!");
															}
														},
													});

													//api calling onclick of save changes
													$("#saveChangesInEdit").on("click", function (e) {
														e.preventDefault();

														{
															var add_form_data = {
																customerID: $("#custId").val(),
																creditNoteNo: $("#creditNoteNo").text(),
																toEmailID: $("#to").val(),
																fromEmailID: $("#from").val(),
																subject: $("#subject").val(),
																bccEmailID: $("#bcc").val(),
																mailBody: $("#body").val(),
																cc: $("#cc").val(),
															};
															if (
																NotAllowedNullVal(
																	$("#cc"),
																	"cc ",
																	"#error_block"
																)
															) {
																$.post({
																	url:
																		server_url +
																		`generateInvoiceAndCreditNote/saveCreditNoteMailStatusForCustomer`,
																	contentType: "application/json",
																	headers: authHeader,
																	data: JSON.stringify(add_form_data),
																	success: function (response) {
																		//alert("saved");
																		console.log(
																			"--response-uuu-" +
																			JSON.stringify(response)
																		);
																		if (response.status == "OK") {
																			//location.reload(true);
																			// SUBMIT MESSAGE
																			$("#success_block").empty();
																			$("#success_block").show();
																			$("#success_block").append(
																				"Mail will be sent shortly !"
																			);
																			setTimeout(function () {
																				$("#success_block").hide();
																			}, 3000);
																			setTimeout(function () {
																				window.location.href = contextPath +
																					`/creditNoteMaster`;
																			}, 1000);
																		}
																	},
																	error: function (error) {
																		console.log(error);
																		if (error.responseJSON != undefined) {
																			errmssge = error.responseJSON.status;
																			console.log(
																				"Error responseJSON",
																				error.responseJSON
																			);
																		} else {
																			console.log("Error !!!");
																		}
																	},
																});
															}
														}
													});
												}
	});
});

//calculation part

//------

$(document).on("change mouseout onload", ".editQty", function () {
	var currentRow = $(this).closest("tr");
	calculate(currentRow);
});

$(document).on("change mouseout", ".editRate", function () {
	//alert( "Rate " + $(this).val() );
	var currentRow = $(this).closest("tr");
	calculate(currentRow);
	//calculate($(this));
});

$(document).on("change mouseout", ".editTax", function () {
	//alert( "Rate " + $(this).val() );
	var currentRow = $(this).closest("tr");
	calculate(currentRow);
	//calculate($(this));
});

$(document).on("click mouseout", ".delcal", function () {
	//alert("hi");
	//alert( "Rate " + $(this).val() );
	var currentRow = $(this).closest("tr");
	calculate(currentRow);

	//calculate($(this));
});

function calculate(currentRow) {
	var qty = currentRow.find("td:eq(2) input").val();
	var rate = currentRow.find("td:eq(3) input").val();
	var tax = currentRow.find("td:eq(5) option:selected").text();

	var amt = parseInt(qty) * parseInt(rate);
	var taxAmt = (amt * parseFloat(tax)) / 100;
	var splitValue = taxAmt / 2;
	var total = (amt * parseFloat(tax)) / 100 + amt;
	if (isNaN(amt)) amt = "";
	{
		currentRow.find("td:eq(4) input").val(amt);
		// currentRow.find("td:eq(6) input").val(total);
	}
	if (isNaN(total)) total = "";
	{
		//  currentRow.find("td:eq(4) input").val(amount);
		currentRow.find("td:eq(6) input").val(total);
	}
	if (isNaN(taxAmt)) taxAmt = "";
	{
		currentRow.find("td:eq(7) input").val(taxAmt);
	}
	//currentRow.find('td:eq(4) input').val(amt);
	//currentRow.find('td:eq(6) input').val(total);

    lineWiseAmountTotal = 0;
    MainSubtotal= 0;
    $(".editAmt").each(function () {
    	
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
        	document.getElementById("editSubTotal").value = formattedSubtotal;
        }
    });

    var subTotal = 0;
    var total = 0;
    $(".editTotal").each(function () {
        var lineWiseTotal = $(this).val();
        console.log("TOTAL AMOUNT" + $(this).val());
        subTotal = lineWiseTotal.split(",");

        subTotal.forEach(function (value) {
            total += Number(value);
        });

        console.log("The total is: " + total);
        var formattedNumber = total.toFixed(2);
        if (isNaN(formattedNumber)) formattedNumber = "";
        {

            document.getElementById("editTotal2").value = formattedNumber;
        }
    });
    console.log("qty=" + qty);
    console.log("rate=" + rate);
    console.log("tax=" + tax);
}

//validations
function ValidateService() {
	console.log("hey");
	$(".editcategoryName").each(function () {
		console.log("in CAT NAMEE");
		console.log("Val in service function-" + $(this).val() + "-");
		if (NotAllowedNullVal1($(this).val(), "Category", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function ValidateDesc() {
	$(".editDesc").each(function () {
		console.log("Val in description function-" + $(this).val() + "-");
		if (NotAllowedNullVal1($(this).val(), "Description", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function ValidateQty() {
	$(".editQty").each(function () {
		console.log("Val in QTY function-" + $(this).val() + "-");
		if (NotAllowedNullVal1($(this).val(), "Qunatity", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function ValidateRate() {
	$(".editRate").each(function () {
		console.log("Val in RATE function-" + $(this).val() + "-");
		if (NotAllowedNullVal1($(this).val(), "Rate", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function ValidateTax() {
	$(".editTax").each(function () {
		//console.log("Val in RATE function-"+$(this).val()+"-")
		if (NotAllowedNullVal1($(this).val(), "Tax", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function NumberValidationForQty() {
	$(".editQty").each(function () {
		//console.log("Val in QTY function-"+$(this).val()+"-")

		if (numberValidation($(this).val(), "Qunatity", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}

function NumberValidationForRate() {
	$(".editRate").each(function () {
		//console.log("Val in QTY function-"+$(this).val()+"-")

		if (numberValidation($(this).val(), "Rate", "#error_block")) {
			flag = true;
			//console.log("iff-----");
		} else {
			flag = false;
			return flag;
			//console.log("else-----");
		}
	});
	return flag;
}
