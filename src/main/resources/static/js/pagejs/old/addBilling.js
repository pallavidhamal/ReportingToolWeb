$(document).ready(function () {
  //------
  
  var optionsData = "";
  var optionsDataForTax = "";
  //--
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
        $("#customer").append(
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
  // DUE DATE VALIDATION
  // $("#dueDate").change();


  function dueDateVal() {
    var invoiceDate = document.getElementById("invoiceDate").value;
    var dueDate = document.getElementById("dueDate").value;
    if (Date.parse(dueDate) <= Date.parse(invoiceDate)) {
      $("#error_block").empty();
      $("#error_block").show();
      $("#error_block").append(
        "Due Date should be greater than Invoice date  !"
      );
      //  $(valId).focus();
      setTimeout(function () {
        $("#error_block").hide();
      }, 3000);
      document.getElementById("dueDate").value = "";
    }
  }
  $(document).on("change", "#invoiceDate", function () {
    dueDateVal();
  });
  $(document).on("change", "#dueDate", function () {
    dueDateVal();
  });



  var customerGstin = "";
  //details by id//
  $("#customer").on("change", function (e) {
 //   console.log("on change id", e.target.value);
    let local = e.target.value;
 var currentRow = $(this).closest("tr");
    $.ajax({
      type: "GET",
      url:
        server_url +
        `customerMaster/getCustomerInfoDetailsByCustomerId/${local}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("customer on change", response);
        // console.log("re", response);
        customerGstin = response.payload.gstin;
        customerID = response.payload.customerId;
        $("#customerEmail").val(response.payload.emailId);
        $("#dueDate").val(response.payload.dueDate);
        $("#billingAdd").val(response.payload.billingAddress);
        $("#terms").val(response.payload.terms);
        $("#shippingTo").val(response.payload.shippingAddress);
        $("#shipVia").val(response.payload.shipVia);
        $("#shippingDate").val(response.payload.shippingDate);
        $("#trackingNo").val(response.payload.trackingNo);
        $("#invoiceNo").val(response.payload.invoiceNo);
        // $("#invoiceDate").val(response.payload.invoiceDate);

            //--------------------

        //validateGST
        function validateGST() {
            //alert("in validate")
            $("#sgstdiv").remove();
            $("#cgstdiv").remove();
            $("#igstdiv").remove();
  
            let first_two_digits_com = Number(String(companyGstin1).slice(0, 2));
            let first_two_digits_cust = Number(String(customerGstin).slice(0, 2));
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
  });

  //tax get api

  //-------------------------------------------
  $(function () {
    // Start counting from the thiRD row
    var counter = 2;

    $("#addMore").on("click", function (event) {
      event.preventDefault();


alert();
      var newRow = $("<tr>");
      var cols = "";

      // Table columns
    /*  cols += '<th scrope="row">' + counter + "</th>";*/
      cols +=
        `<td><select name="titles" id="service" class="form-input demo service form-control" >
          <option value="">Select</option>` +
        optionsData +
        `</select></td>`;
        cols +=
        `<td><select name="titles" id="service" class="form-input demo service form-control" >
          <option value="">Select</option>` +
        optionsData +
        `</select></td>`;
     // cols += `<td><input class="hsn form-control rounded-0 " type="text" id="hsn" ></td>`;
      cols += `<td><input class="sku form-control rounded-0 " type="text" id="sku" disabled></td>`;
      cols += `<td><input class="form-control rounded-0" type="text" id="description" disabled></td>`;
           cols += `<td><input class="form-control rounded-0 rate" type="text" id="rate" ></td>`;
      cols += `<td><input class="form-control rounded-0 rate" type="text" id="discount" ></td>`;
      cols += `<td><input class="form-control rounded-0 amount" type="text " id="amount" ></td>`;

      cols += `<td><input class="qty form-control  rounded-0 " type="text"  id="qty" ></td>`;
      cols += `<td><input class="form-control rounded-0 total" type="text " id="total" ></td>`;
    /*  cols +=
        `<td><select name="titles" id="tax" class="form-input tax form-control" >
          <option value="">Select</option>` +
        optionsDataForTax +
        `</select></td>`;*/
      cols += `<td><input type="text" id="total" class="form-input form-control total" ></td>`;
    //  cols += `<td><input type="text" id="taxAmt" class="form-input form-control taxAmt" disabled></td>`;
      cols +=
        '<td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="static/images/delete.png"  ></a></td>';

      // Insert the columns inside a row
      newRow.append(cols);

      // Insert the row inside a table
      $("#tableBody").append(newRow);
      //-------------------- SERVICE DYNAMIC

      /* $.ajax({
          type: "GET",
          url: server_url + `serviceMaster/getAllServiceInfo`,
          enctype: "multipart/form-data",
          headers: authHeader,
          processData: false,
          contentType: false,
          data: null,
          success: function (response) {
           // console.log("hit service", counter); //3
            var mainCounter = counter - 1;
            //console.log("maincounter of sevice is", mainCounter);//2
            for (i = 0; i < response.payload.length; ++i) {
              //console.log();
  
              $("#service" + mainCounter).append(
                `<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`
              );
            }
            console.log("service dynamic success");
            //console.log("re", response);
          },
  
          error: function (error) {
            console.log(error);
            if (error.responseJSON != undefined) {
              console.log("error");
            } else {
              console.log("error");
            }
          },
        });*/
      //---

      //---
      //console.log("---counter---",counter)  -----(dynamic calculation)

      /* function calculation2() {
          let newcounter = counter - 1;
          console.log("newcounter function", newcounter); //2
          var qty2 = document.getElementById(`qty${newcounter}`).value;
        //console.log("temp",document.getElementById(`qty${newcounter}`).id)
          var rate2 = document.getElementById(`rate${newcounter}`).value;
          //  var tax2 = document.getElementById(`tax${newcounter}`).value;
          var dropdown = document.getElementById(`tax${newcounter}`);
          var taxRate2 = dropdown.options[dropdown.selectedIndex].textContent;
          var result = parseInt(qty2) * parseInt(rate2);
          var result1 = (result * parseFloat(taxRate2)) / 100 + result;
  
          if (!isNaN(result)) {
            document.getElementById(`amount${newcounter}`).value = result;
            document.getElementById(`total${newcounter}`).value = result1;
          }
        }
        //console.log("counter of id", counter);
        // multiply2()
        $(`#qty${counter}, #rate${counter}, #tax${counter}`).on(
          "keydown keyup change",
          function () {
            calculation2();
          }
        );*/
      //-------------
      //	console.log("#qty${counter}",`#qty${counter}`)
      //---------------------DYNAMIC TAX
      /* $.ajax({
          type: "GET",
          url: server_url + `gstMaster/getAllGstInfoDetails`,
          enctype: "multipart/form-data",
          headers: authHeader,
          processData: false,
          contentType: false,
          data: null,
          success: function (response) {
            //console.log("hit tax", counter);
  
            var mainCounterTax = counter - 1;
            console.log("maincounter of tax is", mainCounterTax);
            for (i = 0; i < response.payload.length; ++i) {
              $("#tax" + mainCounterTax).append(
                `<option value="${response.payload[i].gstId}">${response.payload[i].percentValue}</option>`
              );
            }
           // console.log("id", "#tax" + mainCounterTax);
            console.log("tax dynamic success");
            //console.log("re", response);
          },
          error: function (error) {
            console.log(error);
            if (error.responseJSON != undefined) {
              console.log("error");
            } else {
              console.log("error");
            }
          },
        });*/
      //---------------------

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
  //-------------------------- SUBMIT BUTTON
  $("#submitBtn").click(function (e) {
    e.preventDefault();
    // alert("in submit SECTION");
    var array = [];

    var headers = [
      "productService",
      "hsnOrSac",
      "sku",
      "description",
      "quantity",
      "rate",
      "amount",
      "gstID",
      "serviceAmountWithGst",
		"gstAmount",
    ];
    var cnt = 1;
    $("#invoiceCreator tr")
      .has("td")
      .each(function () {
        // console.log("in tr");
        var arrayItem = {};
        $("td", $(this)).each(function (index, item) {
          if (index == "0" || index == "7") {
            //arrayItem[headers[index]] = $(item).find("option:selected").text();
            //console.log("index ", index, arrayItem[headers[index]]);
            //console.log("val", $(item).find("option:selected").val())
            if (index == "0") {
              // if (cnt == 1) {
              //   itemVal = $("#service :selected").val();
              //   console.log("testValue00--" + itemVal + "---");
              //   console.log("cnt", cnt);
              // } else {
              //   var itemID = "#service" + cnt;
              //   itemVal = $(itemID + " :selected").val();
              //   console.log("testValue-cnt-" + itemVal + "---");
              // }
              //  console.log("in table data test--" + $("#service").val());

              arrayItem[headers[index]] = $(item).find("option:selected").val();
              //arrayItem[headers[index]] = itemVal;
              //var flag = NotAllowedNullVal1(itemVal, "service", "#error_block");
              //console.log("flag ", flag);
              //NotAllowedNullVal1($(item).find("option:selected").text() , "service01 name" , "#error_block")
            } else if (index == "7") {
              // if (cnt == 1) {
              //   itemVal = $("#tax :selected").val();
              //   console.log("testValue00--" + itemVal + "---");
              //   console.log("cnt", cnt);
              // } else {
              //   var itemID = "#tax" + cnt;
              //   itemVal = $(itemID + " :selected").val();
              //   console.log("testValue-cnt-" + itemVal + "---");
              // }
              //arrayItem[headers[index]] = itemVal;
              arrayItem[headers[index]] = $(item).find("option:selected").val();
              console.log("TAX vAL", $(item).find("option:selected").val());
              // var flag = NotAllowedNullVal1(itemVal, "tax", "#error_block");
              //console.log("flag ", flag);
              //NotAllowedNullVal1($(item).find("option:selected").text() , "service01 name" , "#error_block")
            }
          } else {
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
    // console.log("array", typeof array);
    //   array = object.values()
    //----------
    //  if (NotAllowedNullVal1(itemVal, "service2", "#error_block"))
    // if (NotAllowedNullVal($(".service"), "Service Name", "#error_block"))
    if (NotAllowedNullVal($("#customer"), "Customer field", "#error_block"))
      if (NotAllowedNullVal($("#dueDate"), "Due Date", "#error_block"))
		if (NotAllowedNullVal($("#tds"), "TDS ", "#error_block"))
        if (ValidateNotNull(".service", "service"))
          if (ValidateQty())
            if (numVal(".qty", "Quantity"))
              if (ValidateRate())
                if (numVal(".rate", "Rate"))
                  if (ValidateNotNull(".tax", "Tax")) {
                    //	if (numVal(".rate"),"rate")
                    //if (numberValidation($(".rate").val(), "Rate ", "#error_block"))

                    //if ( NotAllowedNullVal($(".demo"), "Customer field", "#error_block"))
                    //			if(numberValidation1($("#value").val(), "% Value", "#error_block"))
                    //			if(NotAllowedNullVal($("#desc"), "Description", "#error_block"))
                    var add_form_data = {
                      customerID: $("#customer").val(),
                      custEmailId: $("#customerEmail").val() !== "" ? $("#customerEmail").val() : null,
                      dueDate: $("#dueDate").val() !== "" ? $("#dueDate").val() : null,
                      customerBillingAddress: $("#billingAdd").val() !== "" ? $("#billingAdd").val() : null,
                      terms: $("#terms").val() !== "" ? $("#terms").val() : null,
                      shippingTo: $("#shippingTo").val() !== "" ? $("#shippingTo").val() : null,
                      shippingVia: $("#shipVia").val() !== "" ? $("#shipVia").val() : null,
                      shippingDate: $("#shippingDate").val(),
                      // "invoiceTds": $("#invoiceNo").val(),
                      trackingNo: $("#trackingNo").val() !== "" ? $("#trackingNo").val() : null,
                      invoiceDate: $("#invoiceDate").val() !== "" ? $("#invoiceDate").val() : null,
                      subTotal: $("#subTotal").val() !== "" ? $("#subTotal").val() : null,
                      totalAmount: $("#total02").val() !== "" ? $("#total02").val() : null,
					  igstAmount: $("#igst").val() !== "" ? $("#igst").val() : null,
					  cgstAmount: $("#cgst").val() !== "" ? $("#cgst").val() : null,
					  sgstAmount: $("#sgst").val() !== "" ? $("#sgst").val() : null,
                      //  "balance": $("#bal").val(),
                      messageInvoice: $("#invoiceMsg").val() !== "" ? $("#invoiceMsg").val() : null,
                      messageStatement: $("#statementMsg").val() !== "" ? $("#statementMsg").val() : null,
                      invoiceTds: $("#tds").val() !== "" ? $("#tds").val() : null,

                      // "customerInvoiceServiceDtos": JSON.stringify(array),
                      customerInvoiceServiceDtos: array,
                    };
                    console.log("add_form_data", add_form_data);
                    $.post({
                      url:
                        server_url +
                        `customerService/addCustomerInvoiceAndServiceData`,
                      contentType: "application/json",
                      headers: authHeader,
                      //  data: JSON.stringify(add_form_data),
                      data: JSON.stringify(add_form_data),
                      success: function (response) {
                        //$('#previewModal').modal('show');
                        //console.log("CUST" +$('#customerName').val());
                        console.log("post customer service data", response);

                        //console.log(response);
                        if (response.status == "OK") {
                          //window.location.href = "http://localhost:8080/invoicingweb/k";
							var invID = response.payload;
							// alert(invID);
							$.ajax({
								type: "GET",
								url: server_url + `customerService/getInvoiceMailResponseByInvoiceID/${invID}`,
								headers: authHeader,
	                            processData: false,
	                            contentType: false,
	                            data: null,
	                            success: function (response) {
									 $("#previewModal").modal({
			                            backdrop: "static",
			                            keyboard: false,
			                          });
			                          // {backdrop: 'static', keyboard: false}
			                          customerId = response.payload.customerID;
			                          incoiceNO = response.payload.invoiceNo;
			                          // 	$("#from").val(response.payload.fromEmailID);
			                          $("#to").val(response.payload.custEmailId);
			                          $("#bcc").val(response.payload.bccEmailID);
			                          $("#cc").val(response.payload.fromEmailID);
			                          $("#subject").val(response.payload.subject);
			                          $("#body").val(response.payload.mailBody);
			
			                          //$('#from2').val($('#from').val());
			                          //document.getElementsByClassName("from2").innerHTML = $("#from").val();
			                          document.getElementById("from2").innerHTML =
			                            $("#from").val();
			                          document.getElementById("from3").innerHTML =
			                            $("#from").val();
			                          //     document.getElementById("to2").innerHTML = $("#to").val();
			                          document.getElementById("invoice2").innerHTML =
			                            response.payload.invoiceNo;
			                          document.getElementById("invoiceN").innerHTML =
			                            response.payload.invoiceNo;
			                          document.getElementById("due").innerHTML =
			                            response.payload.dueDate;
			                          document.getElementById("inr").innerHTML =
			                            response.payload.totalAmount;
			
			                          $(document).on("change mouseout", "#to", function () {
			                            document.getElementById("to2").innerHTML =
			                              $("#to").val();
			                          });
									                        console.log("invoice Number " + incoiceNO);
                        console.log("from field " + $("#from").val());
                        //	 INVOICE-00645 from S Cube Technologies Pvt Ltd.
                        console.log("cust ID" + customerId);
                        // Delete api call

                        $("#close").on("click", function (e) {
                          console.log("invoice Number " + incoiceNO);
                          console.log("cust ID " + customerId);
                          $.ajax({
                            type: "GET",
                            url:
                              server_url +
                              `customerService/removeCustomerInvoiceAndServiceData/${customerId}/${incoiceNO}`,
                            enctype: "multipart/form-data",
                            headers: authHeader,
                            processData: false,
                            contentType: false,
                            data: null,
                            success: function (response) {
                              console.log("  DELETE API succeed");
                              //location.reload(true);
                            },
                            error: function (error) {
                              console.log(error);
                            },
                          });
                        });

                        console.log("after cust id", customerId);
                        //---------save

                        $("#save").on("click", function (e) {
                          e.preventDefault();
                          {
                            var add_form_data = {
                              customerID: customerId, // "9374bdd32d",
                              invoiceNo: response.payload.invoiceNo, //"INVOICE-00448",
                              toEmailID: $("#to").val(),
                              fromEmailID: $("#from").val(),
                              subject: $("#subject").val(),
                              bccEmailID: $("#bcc").val(),
                              cc: $("#cc").val(),
                              mailBody: $("#body").val(),
                            };

							if (NotAllowedNullVal($("#cc"), "Cc", "#error_block")){
				     			  $.post({
                              url:
                                server_url +
                                `generateInvoiceAndCreditNote/saveInvoiceMailStatusForCustomer`,
                              contentType: "application/json",
                              headers: authHeader,
                              data: JSON.stringify(add_form_data),
                              success: function (response) {
                                console.log("i am in success");

                                if (response.status == "OK") {
                                  console.log("i am in success post  if");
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
                                      `/invoice`;
                                  }, 1000);
                                }
                              },
                              error: function (error) {
                                console.log(error);
                                if (error.responseJSON != undefined) {
                                  if (
                                    error.responseJSON.status ==
                                    "DUPLICATE_ENTITY"
                                  ) {
                                    //
                                    //      sameData($("#vendorCompanyName").val(), "#error_block") //
                                  } //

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
                          
                        }

                      },
                      error: function (error) {
                        console.log(error);
                        if (error.responseJSON != undefined) {
                          errmssge = error.responseJSON.status;
                          console.log("Error responseJSON", error.responseJSON);
                        } else {
                          console.log("Error !!!");
                        }
                      },
                    });
                  }

    //---------
  });


  // --------------------------


  //-------------------------


  function getService() {
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `serviceMaster/getAllServiceInfo`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        //row append

        for (i = 0; i < response.payload.length; ++i) {
          $(".service").append(
            `<option value="${response.payload[i].serviceID}">${response.payload[i].serviceName}</option>`
          );
          optionsData =
            optionsData +
            `<option value="${response.payload[i].serviceID}">
  ${response.payload[i].serviceName}</option>`;
          // console.log("serviceName optionsData", optionsData);
        }

        //console.log("service dropdown");
        //  console.log("re", response);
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
  getService();
  // ---------------------------------
  // --------------------------
  function getTax() {
    //service get api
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
        // console.log("tax gstVal", gstVal);
          $(".tax").append(
            `<option value="${response.payload[i].gstId}">${gstVal}</option>`
          );
          optionsDataForTax =
            optionsDataForTax +
            `<option value="${response.payload[i].gstId}">${gstVal}</option>`;
          // console.log("tax dropdown", optionsDataForTax);
        }

        //console.log("tax dropdown", response);
        //     console.log("re", response);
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
  // ---------------------------------

  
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
        console.log("companyGstin1", companyGstin1);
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
    var qty = currentRow.find("td:eq(4) input").val();
    var rate = currentRow.find("td:eq(5) input").val();
    var tax = currentRow.find("td:eq(7) option:selected").text();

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

        console.log("The total calGST is: " + total);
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

        console.log("SPLIT TAXX" + lineWiseTotalTax);
        subTax = lineWiseTotalTax.toString().split(",");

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

  $(document).on("change", ".rate ,.tax , .qty", function () {
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    //calculate(currentRow);
    console.log("change ", currentRow);
    calculateGst(currentRow);

    //calculate($(this));
  });

  $(document).on("click mouseout", ".deletBtn", function () {
    var currentRow = $(this).closest("tr");
    calculateGst(currentRow);
  });


});

$(document).on("change mouseout", ".qty", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("change mouseout", ".amount", function () {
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
    //alert("hi");
    //alert( "Rate " + $(this).val() );
    var currentRow = $(this).closest("tr");
    calculate(currentRow);
    //calculate($(this));
});

$(document).on("change mouseout", "#tds", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});

$(document).on("click", ".deletBtn", function () {
  var currentRow = $(this).closest("tr");
  calculate(currentRow);
});
function calculate(currentRow) {
  var qty = currentRow.find("td:eq(7) input").val();
  var rate = currentRow.find("td:eq(6) input").val();
  
    console.log("qty--"+qty );
      console.log("rate--"+rate );

  // var tax = currentRow.find("td:eq(7) option:selected").text();
  
  
  //var tds = $("#tds").val();
  var amount = parseInt(qty) * parseInt(rate);
  
  console.log("AMOUNT--"+amount );
  //var total = (amount * parseFloat(tax)) / 100 + amount;
   // var taxAmt = (amount * parseFloat(tax)) / 100;
    //alert("tax amount:" + taxAmt);
 //   var splitValue = taxAmt / 2;
  if (isNaN(amount)) amount = "";
  {
    currentRow.find("td:eq(8) input").val(amount);
    // currentRow.find("td:eq(8) input").val(total);
  }
  if (isNaN(total)) total = "";
  {
    //  currentRow.find("td:eq(6) input").val(amount);
   // currentRow.find("td:eq(8) input").val(total);
  }
   /* if (isNaN(taxAmt)) taxAmt = "";
    {
        currentRow.find("td:eq(9) input").val(taxAmt);
    }*/
    
//FOR GETTING SUBTOTAL
    lineWiseAmountTotal = 0;
    MainSubtotal= 0;
    $(".amount").each(function () {
    	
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
  $(".total").each(function () {
    var lineWiseTotal = $(this).val();
    //console.log("TOTAL AMOUNT"+ $(this).val());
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

if (isNaN(total)) total = "";
    {
      document.getElementById("subTotal").value = total;
    }



    if (isNaN(finalTotal)) finalTotal = "";
    {
     // document.getElementById("total02").value = finalTotal;
    }
  });


  /*  console.log("qty=" + qty);
      console.log("rate=" + rate);
      console.log("tax=" + tax);*/
}
