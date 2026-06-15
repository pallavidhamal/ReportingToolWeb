$(document).ready(function () {
    //edit Vendor
    var local = getUrlParameter("id");
    var vendorId;
    console.log(local);

    $.ajax({
        type: "GET",
        url: server_url + `currencyMaster/getAllCurrencyLists`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
            for (i = 0; i < response.payload.length; ++i) {
                $("#editVendorCurrency").append(`
                                                       <option value="${response.payload[i].currencyID}">${response.payload[i].currencyName}</option>
         `);
            }

            console.log("I am in currency dropdown");
            console.log("re", response);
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

    $.ajax({
        type: "GET",
        url: server_url + `paymentMethod/getAllPaymentMethodList`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
            for (i = 0; i < response.payload.length; ++i) {
                $("#editVendorPaymentMethod").append(`
                                                       <option value="${response.payload[i].paymentMethodID}">${response.payload[i].paymentMethodName}</option>
         `);
            }

            console.log("I am in payment dropdown");
            console.log("re", response);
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
    $.ajax({
        type: "GET",
        url: server_url + `vendorMaster/getVendorInfoByVendorID/${local}`,
        enctype: "multipart/form-data",
        headers: authHeader,
        processData: false,
        contentType: false,
        data: null,
        success: function (response) {
            console.log("get Vendor infoby id succeed", response);
            vendorId = response.payload.vendorID;
            $("#editVendorTitle").val(response.payload.title);
            $("#editVendorFirstName").val(response.payload.vendorFirstName);
            $("#editVendorLastName").val(response.payload.vendorLastName);
            $("#editVendorCompanyName").val(response.payload.companyName);
            $("#editVendorEmailId").val(response.payload.emailId);
            $("#editVendorPhone").val(response.payload.vendorContactNo);
            $("#editVendorFax").val(response.payload.fax);
            $("#editVendorWebsite").val(response.payload.website);
            $("#editVendorBillAdd").val(response.payload.billingAddress);
            $("#editVendorBillCity").val(response.payload.billingCity);
            $("#editVendorBillState").val(response.payload.billingState);
            $("#editVendorBillCountry").val(response.payload.billingCountry);
            $("#editVendorBillPin").val(response.payload.billingPinCode);
            $("#editVendorShippAdd").val(response.payload.shippingAddress);
            $("#editVendorShippCity").val(response.payload.shippingCity);
            $("#editVendorShippState").val(response.payload.shippingState);
            $("#editVendorShippCountry").val(response.payload.shippingCountry);
            $("#editVendorShippPin").val(response.payload.shippingPinCode);
            $("#editVendorGstRegNo").val(response.payload.gstRegistrationNo);
            $("#editVendorGstIN").val(response.payload.gstin);
            $("#editVendorTaxRegNo").val(response.payload.taxRegistrationNo);
            $("#editVendorCstRegNo").val(response.payload.cstRegistrationNo);
            $("#editVendorPanNo").val(response.payload.panNo);
            $("#editVendorPaymentMethod").val(response.payload.paymentMethodID);
            $("#editVendorDeliveryMethod").val(response.payload.prefDelieveryMethod);
            $("#editVendorTerms").val(response.payload.paymentTerms);
            $("#editVendorCurrency").val(response.payload.currencyID);
            $("#editVendorOpeningBal").val(response.payload.openingBalance);
            $("#editVendorAsOf").val(response.payload.paymentDate);
            $("#editVendorPayWith").val(response.payload.paysWith);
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

    $("#editVendor").on("submit", function (e) {
        e.preventDefault();
        if (
            NotAllowedNullVal($("#editVendorFirstName"), "First Name", "#error_block")
        )
            if (
                NotAllowedNullVal($("#editVendorLastName"), "Last Name", "#error_block")
            )
                if (
                    phoneValidation($("#editVendorPhone").val(), "Phone", "#error_block")
                )
                    if (
                        validateEmail(
                            $("#editVendorEmailId").val(),
                            "Email",
                            "#error_block"
                        )
                    ) {
                        var form_data = {
                            vendorID: vendorId,
                            title: $("#editVendorTitle").val(),
                            vendorFirstName: $("#editVendorFirstName").val(),
                            vendorLastName: $("#editVendorLastName").val(),
                            vendorContactNo: $("#editVendorPhone").val(),
                            companyName: $("#editVendorCompanyName").val(),
                            vendorEmailID: $("#editVendorEmailId").val(),
                            fax: $("#editVendorFax").val(),
                            website: $("#editVendorWebsite").val(),
                            billingAddress: $("#editVendorBillAdd").val(),
                            billingCity: $("#editVendorBillCity").val(),
                            billingState: $("#editVendorBillState").val(),
                            billingCountry: $("#editVendorBillCountry").val(),
                            billingPinCode: $("#editVendorBillPin").val(),
                            shippingAddress: $("#editVendorShippAdd").val(),
                            shippingCity: $("#editVendorShippCity").val(),
                            shippingState: $("#editVendorShippState").val(),
                            shippingCountry: $("#editVendorShippCountry").val(),
                            shippingPinCode: $("#editVendorShippPin").val(),
                            gstRegistrationNo: $("#editVendorGstRegNo").val(),
                            gstin: $("#editVendorGstIN").val(),
                            taxRegistrationNo: $("#editVendorTaxRegNo").val(),
                            cstRegistrationNo: $("#editVendorCstRegNo").val(),
                            panNo: $("#editVendorPanNo").val(),
                            prefPaymentMethod: $("#editVendorPaymentMethod").val(),
                            prefDelieveryMethod: $("#editVendorDeliveryMethod").val(),
                            paymentTerms: $("#editVendorTerms").val(),
                            openingBalance: $("#editVendorOpeningBal").val(),
                            paymentDate: $("#editVendorAsOf").val(),
                            paysWith: $("#editVendorPayWith").val(),
                            currencyName: $("#editVendorCurrency").val(),
                        };
                        console.log(form_data);
                        $.post({
                            url: server_url + "vendorMaster/updateVendor",
                            contentType: "application/json",
                            headers: authHeader,
                            data: JSON.stringify(form_data),
                            success: function (response) {
                                console.log("Calling", response);
                                console.log(form_data);
                                if (response.status == "OK") {
                                    //location.reload(true);

                                    // SUBMIT MESSAGE
                                    $("#success_block").empty();
                                    $("#success_block").show();
                                    $("#success_block").append("Form Submitted successfully !");
                                    setTimeout(function () {
                                        $("#success_block").hide();
                                    }, 3000);
                                    setTimeout(function () {
                                        window.location.href = contextPath+  `/vendorMaster`;
                                    }, 1000);
                                }
                            },
                            error: function (error) {
                                console.log(error);
                            },
                        });
                    }
    });
});
