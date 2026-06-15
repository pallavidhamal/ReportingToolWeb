let optionsData = "";
let counter = 2;

$(document).ready(function () {
    const localId = getUrlParameter("id");
    // Ensure getRmList completes before fetching finished good details
    getRmList().then(() => {
        fetchFinishedGoodDetails(localId);
    });

    // Edit API call
    $(document).on("click", "#editFinishedGoodSubmit", function (e) {
        e.preventDefault();
        if (
            NotAllowedNullVal($("#editName"), "Finished Good Name", "#error_block") &&
            NotAllowedNullVal($("#editPrice"), "Price", "#error_block") &&
            ValidateNotNull(".quanty", "Quantity")
        ) {
            let myarray = [];
            let seen = new Set();
            let duplicateFound = true;
            $("#fgRmBody tr").each(function () {
                const $row = $(this);
                const $select = $row.find('td').eq(0).find("select");
                const $qtyInput = $row.find('td').eq(1).find("input").eq(0);
                const $idInput = $row.find('td').eq(1).find("input").eq(1);
                const $isDeletedInput = $row.find('td').eq(0).find("input");
                const key = $select.val();
                if (
                    SelectBoxNotAllowedNullVal($select, "Raw Material", "#error_block") &&
                    NotAllowedZeroVal($qtyInput, "Raw Material Quantity", "#error_block")
                ) {
                    if (seen.has(key)) {
                        errorBlock("#error_block", " Duplicate row for RM found ");
                        duplicateFound = false;
                        return false; // break out of loop
                    } else {
                        seen.add(key);
                        myarray.push({
                            rawmaterialid: key,
                            quantity: $qtyInput.val(),
                            id: $idInput.val(),
                            isdeleted: $isDeletedInput.val(),
                        });
                    }
                } else {
                    duplicateFound = false;
                }
            });
            if (duplicateFound) {
                const edit_form_data = {
                    id: localId,
                    name: $('#editName').val(),
                    price: $('#editPrice').val(),
                    remark: $('#editRemark').val(),
                    finishedGoodRmIncomingDto: myarray
                };
                $.ajax({
                    type: 'PUT',
                    url: `${server_url}finishedGood/update`,
                    contentType: "application/json",
                    headers: authHeader,
                    data: JSON.stringify(edit_form_data),
                    success: function (response) {
                        if (response.status === "OK") {
                            ajaxsuccessmsg('Form Submitted successfully !');
                            setTimeout(function () {
                                window.location.href = contextPath + `fgMaster`;
                            }, 1000);
                        }
                    },
                    error: function (error) {
                        ajaxerrormsg(error);
                    }
                });
            }
        }
    });
});

function getRmList() {
    return new Promise((resolve, reject) => {
        $.ajax({
            type: 'GET',
            url: `${server_url}rawMaterial/get`,
            enctype: 'application/json',
            headers: authHeader,
            processData: false,
            contentType: false,
            data: null,
            success: function (response) {
                $(".selRawMaterial").empty();
                $(".selRawMaterial").append('<option value="0">  - Select Raw Material - </option>');
                optionsData = '';
                $.each(response.payload, function (index, value) {
                    $(".selRawMaterial").append(`<option value="${value.id}">${value.name}</option>`);
                    optionsData += `<option value="${value.id}">${value.name}</option>`;
                });
                resolve();
            },
            error: function (err) {
                ajaxerrormsg(err);
                reject(err);
            }
        });
    });
}

function fetchFinishedGoodDetails(localId) {
    $.ajax({
        type: 'GET',
        url: `${server_url}finishedGood/get/${localId}`,
        headers: authHeader,
        success: function (response) {
            const payload = response.payload;
            $('#editName').val(payload.name);
            $('#editPrice').val(payload.price);
            $('#editRemark').val(payload.remark);

            // Populate existing raw materials
            payload.finishedGoodRmResponseDto.forEach((item, i) => {
                const { quantity, rawmaterialid, id: recid, isDeleted } = item;
                if (isDeleted === "Inactive") {
                    const newRow = $("<tr>");
                    let cols = '';
                    cols += `<td><select name="titles" id="selRawMaterial${counter}" class="form-input demo selRawMaterial form-control" style="width: 100%">
                        <option value="">Select Raw Material</option>${optionsData}</select>
                        <input class="isdeleted form-control nuz rounded-0 integer" type="hidden" id="isdeleted" value="${isDeleted}"></td>`;
                    cols += `<td><input class="qty form-control nuz rounded-0 integer quanty" type="text" id="qty" value="${quantity}">
                        <input class="fgrmid form-control nuz rounded-0 integer" type="hidden" id="fgrmid" value="${recid}"></td>`;
                    if (i === 0) {
                        cols += '<td><a id="addMore"><img src="/images/plus2.png" /></a></td>';
                    } else {
                        cols += '<td><a href="#" class="deletBtn" id="deleteRow"><img src="/images/delete.png"></a></td>';
                    }
                    newRow.append(cols);
                    $("#fgRmBody").append(newRow);
                    $(`#selRawMaterial${counter}`).val(rawmaterialid);
                    counter++;
                }
            });
        },
        error: ajaxerrormsg
    });
}

// Add more raw material rows
document.addEventListener("click", function (e) {
    if (e.target && (e.target.id === "addMore" || $(e.target).closest('#addMore').length)) {
        e.preventDefault();
        const newRow = $("<tr>");
        let cols = '';
        cols += `<td><select name="titles" id="selRawMaterial${counter}" class="form-input demo selRawMaterial form-control" style="width: 100%">
            <option value="">Select Raw Material</option>${optionsData}</select>
            <input class="isdeleted form-control nuz rounded-0 integer" type="hidden" id="isdeleted"></td>`;
        cols += `<td><input class="qty form-control nuz rounded-0 integer quanty" type="text" id="qty"></td>`;
        cols += '<td><a href="#" class="deletBtn" id="deleteRow"><img src="/images/delete.png"></a></td>';
        newRow.append(cols);
        $("#fgRmBody").append(newRow);
        counter++;
    }
});

// Delete row handler
$(document).on("click", ".deletBtn", function (event) {
    event.preventDefault();
    $(this).closest("tr").find('td').find("input").eq(0).val("Y");
    $(this).closest("tr").hide();
});

function ValidateRm() {
    $(".selRawMaterial").each(function () {
        if (SelectBoxNotAllowedNullVal($(this), "Raw Material", "#error_block")) {
            flag = true;
        } else {
            flag = false;
            return flag;
        }
    });
    return flag;
}

function ValidateRMRow() {
    var seen = new Set();
    var duplicateFound = true;

    $('#purchaseProducts tr').each(function () {
        var it = $(this).find('td:eq(0) select').val();
        var isDel = $(this).find('td:eq(0) input').val();
        var key = it;

        if (seen.has(key)) {
            if (isDel != "Y") {
                errorBlock("#error_block", " Duplicate row for RM found ")
                duplicateFound = false;
                return false; // break out of loop
            }
        } else {
            seen.add(key);
        }
    });

    return duplicateFound;
}