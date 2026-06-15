var deleteId;
$(document).ready(function () {
  //alert("hi doc");
  $.ajax({
    type: "GET",
    url: server_url + "gstMaster/getAllGstInfoDetails",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      //console.log('i am in success');
      var orderTable = $("#gstMaster").DataTable({
        destroy: true,
        data: response.payload,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "gstMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          { data: "percentValue" },
          { data: "description" },
          {
            data: null,
            render: function (data, type, row) {
              var id = data.gstId;
              var action = `<a class="details-btn editGSTbtn" id=${id}>Edit</a> <a class="details-btn deleteGSTbtn" id=${id}>Delete</a>`;
              return action;
            },
          },
        ],
      });
    },
    error: function (error) {
      console.log(error);
      if (error.responseJSON != undefined) {
        console.log("error undefined");
      } else {
        console.log("Server Error! Please contact administrator");
      }
    },
  });
  //$(".editGSTbtn").click(function(){
  $("#gstMaster").on("click", ".editGSTbtn", function () {
    var editId = $(this).attr("id");
   // localStorage.setItem("dataId", editId);

   // window.location.href = contextPath + `/editGst`;
    window.location.href = contextPathUrl+ `/editGst?id=`+editId;
  });

  //DELETE MODAL
  // $(".deleteGSTbtn").click(function(){
  $("#gstMaster").on("click", ".deleteGSTbtn", function () {
    console.log("you are in delete");
    deleteId = $(this).attr("id");

    console.log("delete  Id--- " + deleteId);

    $("#delGST").modal("show");
  });

  /*$("#hdtitle").on('click', function(){
                 $("#exampleModalCenter").modal('show');
              })*/

  // Delete api call
  $("#delGSTBtn").on("click", function (e) {
    console.log("delete  Id " + deleteId);
    $.ajax({
      type: "GET",
      url: server_url + `gstMaster/deleteGstInfoDetailsByGstId/${deleteId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("API CALLING OF DELETE");
        $("#success_block").empty();
        $("#success_block").show();
        $("#success_block").append("Gst Deleted!");
        setTimeout(function () {
          $("#success_block").hide();
        }, 3000);
        setTimeout(function () {
          location.reload(true);
        }, 500);
      },
      error: function (error) {
        console.log(error);
      },
    });
  });
});



//			    			      function openDelModal(id){
//
//			    				  		console.log(" in open delete");
//
//			    				  		  swal({
//			    				  		    text: "Are you sure, please confirm?",
//			    				  		    buttons: [
//			    				  		      'Cancel',
//			    				  		      'Ok'
//			    				  		    ],
//			    				  		  }).then(function (isConfirm) {
//
//			    				  				$.ajax({
//
//			    				  						type: 'GET',
//			    				  					    url: server_url + 'gstMaster/deleteGstInfoDetailsByGstId/' + id ,
//			    				  						enctype: 'multipart/form-data',
//			    				  					    headers: authHeader,
//			    				  						contentType: false,
//			    				  					    processData: false,
//			    				  					    data: null,
//			    				  					    success: function (response) {
//			    				  					    	console.log("in a deleetee");
//			    				  							console.log(response)
//
//
//			    				  						  	// $('#loader').hide();
//			    				  					    },
//			    				  					    error: function (error) {
//			    				  						      console.log(error)
//			    				  						      if (error.responseJSON != undefined) {
//			    				  						    	  console.log("error undefined");
//			    				  						      } else {
//			    				  						    	  console.log("Server Error! Please contact administrator");
//			    				  						      }
//			    				  						    }
//			    				  					  })
//			    				  			})
//			    				  		}
