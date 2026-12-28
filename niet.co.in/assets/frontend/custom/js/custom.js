  var siteURL = ENDPOINT;
  /******CONTACT FORM JS START HERE ***********/
  $(document).on('click', '#contact_submit', function(e) {
      var current_form_id = '#' + $(this).closest("form").attr('id');
      var enquiry_formData = new FormData($(current_form_id)[0]);
      var status = 1;
      var Email = $("#email").val();
      var phone = $("#phone").val();
      var CheckPhone = mobilenumber(phone);
      var CheckEmail = isEmail(Email);
      // $("#contact_submit").prop("disabled",!0);
      $(current_form_id + " .validation_required").each(function() {
          if (this.value) {
              $(this).removeClass("error");
          } else {
              $(this).addClass("error");
              status = 0;
          }
      });
      if (!CheckEmail && Email) {
          status = 0;
          $(current_form_id + '_email_error').css('color', 'red').text('Please Enter a valid Email address');
      } else {
          $(current_form_id + '_email_error').text('');
      }

      if ($('#agree').is(":checked")) {
          $('#agree_error').css('color', 'red').text('');
      } else {
          $('#agree_error').css('color', 'red').text('Please check this box if you want to proceed');
          status = 0;
      }

      if (!CheckPhone && phone) {
          status = 0;
          $(current_form_id + '_phone_error').css('color', 'red').text('Please Enter a 10 digit mobile number');
      } else {
          $(current_form_id + '_phone_error').text('');
      }

      var recaptchaResponse = grecaptcha.getResponse();
      if (recaptchaResponse.length === 0) {
          status = 0;
          // $('.captcha_error').remove();
          $('.captcha_error').css('color', 'red').text('Please complete the reCAPTCHA');
      } else {
          $('.captcha_error').text('');
      }

      if (status) {
          $(".contact_loader").css("display", "inline-block");
          $.ajax({
              url: siteURL + "contact/enquire",
              type: "POST",
              dataType: "json",
              data: enquiry_formData,
              contentType: false,
              cache: false,
              processData: false,
              success: function(success_data) {
                  if (success_data.status == 1) {
                      window.location.href = siteURL + "thank-you";
                      $(".contact_loader").css("display", "none");
                      $("#contact_submit").prop("disabled", !1);
                  } else {
                      if (success_data.status == 111) {
                          $('.captcha_error').css('color', 'red').text('Please Fill the Captcha');
                      }
                  }
              }
          })
      }
  });

  $(document).on('click', 'input[type=text],input[type=email],input[type=number],input[type=checkbox],#state,#course', function(e) {
      $("#contact_submit").prop("disabled", !1);
  });

  /******CONTACT FORM JS END HERE ***********/



  /******ALUMNI FORM JS START HERE ***********/

  //  $(document).on('click', '#alumni_submit', function(e) {
  //     var current_form_id = '#' + $(this).closest("form").attr('id');  
  //     var enquiry_formData = new FormData($(current_form_id)[0]);
  //     var status = 1;
  //     var Email = $("#email").val(); 
  //     var phone = $("#phone").val();
  //     var CheckPhone = mobilenumber(phone);
  //     var CheckEmail = isEmail(Email);
  //     $("#alumni_submit").prop("disabled", true);
  //     $(current_form_id + " .validation_required").each(function() {
  //         if (this.value) {
  //             $(this).removeClass("error");
  //         } else {
  //             $(this).addClass("error");
  //             status = 0;
  //         }
  //     });

  //     if ($("#email").val().trim() === "") {
  //         status = 0;
  //         $(".email_error").css('color', 'red').text('Please enter your email number');
  //     } else {
  //         $(".email_error").text('');
  //     }

  //     if ($("#phone").val().trim() === "") {
  //         status = 0;
  //         $(".phone_error").css('color', 'red').text('Please enter your phone number');
  //     } else {
  //         var phoneValue = $("#phone").val().trim();
  //         var phoneLength = phoneValue.length;
  //         if (phoneLength < 10 || phoneLength > 12) {
  //             status = 0;
  //             $(".phone_error").css('color', 'red').text('Phone number should be between 10 and 12 digits');
  //         } else {
  //             $(".phone_error").text('');
  //         }
  //     }



  //     // Validation for other fields
  //     if ($("#name").val().trim() === "") {
  //         status = 0;
  //         $(".name_error").css('color', 'red').text('Please enter your name');
  //     } else {
  //         $(".name_error").text('');
  //     }

  //     if ($("#gender").val() === "") {
  //         status = 0;
  //         $(".gender_error").css('color', 'red').text('Please select your gender');
  //     } else {
  //         $(".gender_error").text('');
  //     }

  //     if ($("#pincode").val().trim() === "") {
  //         status = 0;
  //         $(".pincode_error").css('color', 'red').text('Please enter your pincode');
  //     } else {
  //         var pincodeValue = $("#pincode").val().trim();
  //         if (!/^\d{6}$/.test(pincodeValue)) {
  //             status = 0;
  //             $(".pincode_error").css('color', 'red').text('Pincode should be exactly 6 digits');
  //         } else {
  //             $(".pincode_error").text('');
  //         }
  //     }


  //     if ($("#qualification").val().trim() === "") {
  //         status = 0;
  //         $(".qualification_error").css('color', 'red').text('Please enter your qualification');
  //     } else {
  //         $(".qualification_error").text('');
  //     }

  //     if ($("#current_status").val().trim() === "") {
  //         status = 0;
  //         $(".current_status_error").css('color', 'red').text('Please enter your current status');
  //     } else {
  //         $(".current_status_error").text('');
  //     }

  //     if ($("#personal_info").val().trim() === "") {
  //         status = 0;
  //         $(".personal_info_error").css('color', 'red').text('Please enter your personal information');
  //     } else {
  //         $(".personal_info_error").text('');
  //     }

  //     if ($("#marital_status").val().trim() === "") {
  //         status = 0;
  //         $(".marital_status_error").css('color', 'red').text('Please choose your marital status');
  //     } else {
  //         $(".marital_status_error").text('');
  //     }

  //     if ($("#interest").val().trim() === "") {
  //         status = 0;
  //         $(".interest_error").css('color', 'red').text('Please enter your interest');
  //     } else {
  //         $(".interest_error").text('');
  //     }

  //     if ($("#occupation").val().trim() === "") {
  //         status = 0;
  //         $(".occupation_error").css('color', 'red').text('Please enter your occupation');
  //     } else {
  //         $(".occupation_error").text('');
  //     }

  //     if ($("#work_address").val().trim() === "") {
  //         status = 0;
  //         $(".work_address_error").css('color', 'red').text('Please enter your work address');
  //     } else {
  //         $(".work_address_error").text('');
  //     }

  //     if ($("#employer").val().trim() === "") {
  //         status = 0;
  //         $(".employer_error").css('color', 'red').text('Please enter your employer');
  //     } else {
  //         $(".employer_error").text('');
  //     }

  //     if ($("#designation").val().trim() === "") {
  //         status = 0;
  //         $(".designation_error").css('color', 'red').text('Please enter your designation');
  //     } else {
  //         $(".designation_error").text('');
  //     }

  //     if ($("#news").val().trim() === "") {
  //         status = 0;
  //         $(".news_error").css('color', 'red').text('Please enter news');
  //     } else {
  //         $(".news_error").text('');
  //     }

  //     // Repeat this pattern for other fields like personal_info, marital_status, interest, occupation, work_address, employer, designation, and news

  //     var recaptchaResponse = grecaptcha.getResponse(); 
  //     if (recaptchaResponse.length === 0) {
  //         status = 0;
  //         $('.captcha_error').css('color', 'red').text('Please complete the reCAPTCHA');
  //     } else {
  //         $('.captcha_error').text('');
  //     }

  //     if (status) {
  //         $(".alumni_loader").css("display","inline-block");
  //         $.ajax({
  //             url           : siteURL+"alumni/alumni_enquire",
  //             type          : "POST",
  //             dataType      : "json",
  //             data          : enquiry_formData,
  //             contentType   : false,
  //             cache         : false,
  //             processData   : false,
  //             success       : function(success_data) {
  //                 if(success_data.status==1) {
  //                     window.location.href = siteURL+"alumni-thank-you";
  //                     $(".alumni_loader").css("display","none");
  //                     $("#alumni_submit").prop("disabled", false);
  //                 } else {
  //                     if (success_data.status == 111) {
  //                         $('.captcha_error').css('color', 'red').text('Please Fill the Captcha');
  //                     }
  //                 }
  //             }
  //         });
  //     }
  // });
  $(document).ready(function() {
      function validateEmail(email) {
          var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          return emailPattern.test(email);
      }
      var validateField = function(element) {
          var value = element.val().trim();
          var id = element.attr('id');
          var errorElement = $("." + id + "_error");
          var status = 1;

          switch (id) {
              case 'email':
                  if (value === "") {
                      errorElement.css('color', 'red').text('Please enter your email');
                      status = 0;
                  } else if (!validateEmail(value)) {
                      errorElement.css('color', 'red').text('Please enter a valid email address');
                      status = 0;
                  } else {
                      errorElement.text('');
                  }
                  break;
              case 'phone':
                  if (value === "") {
                      errorElement.css('color', 'red').text('Please enter your phone number');
                      status = 0;
                  } else if (value.length < 10) {
                      errorElement.css('color', 'red').text('Phone number should be exactly 10 digits');
                      status = 0;
                  } else if (value.length > 10) {
                      element.val((parseInt(element.val().toString().slice(0, -1))));
                      errorElement.css('color', 'red').text('Phone number should be exactly 10 digits');
                      status = 0;
                  } else {
                      errorElement.text('');
                  }
                  break;
              case 'pincode':
                  // Prevent typing non-numeric characters
                  element.on('input', function(e) {
                      var inputValue = e.target.value;
                      e.target.value = inputValue.replace(/\D/g, ''); // Remove non-numeric characters
                  });

                  if (value === "") {
                      errorElement.css('color', 'red').text('Please enter valid your pincode');
                      status = 0;
                  } else if (!/^\d{6}$/.test(value)) {
                      errorElement.css('color', 'red').text('Pincode should be exactly 6 digits');
                      status = 0;
                  } else {
                      errorElement.text('');
                  }
                  if (value.length > 6) {
                      element.val(value.slice(0, 6));
                  }

                  break;

              case 'name':
              case 'qualification':
              case 'current_status':
              case 'personal_info':
              case 'interest':
              case 'occupation':
              case 'work_address':
              case 'employer':
              case 'designation':
              case 'news':
                  if (value === "") {
                      errorElement.css('color', 'red').text('Please enter your ' + id.replace('_', ' '));
                      status = 0;
                  } else {
                      errorElement.text('');
                  }
                  break;
              case 'gender':
              case 'marital_status':
                  if (value === "") {
                      errorElement.css('color', 'red').text('Please select your ' + id.replace('_', ' '));
                      status = 0;
                  } else {
                      errorElement.text('');
                  }
                  break;
              default:
                  break;
          }

          return status;
      };

      var validateForm = function() {
          var status = 1;

          $(".validation_required").each(function() {
              var elementStatus = validateField($(this));
              if (elementStatus === 0) {
                  status = 0;
              }
          });

          var recaptchaResponse = grecaptcha.getResponse();
          if (recaptchaResponse.length === 0) {
              status = 0;
              $('.captcha_error').css('color', 'red').text('Please complete the reCAPTCHA');
          } else {
              $('.captcha_error').text('');
          }

          return status;
      };

      $(document).on('keyup change blur', '.validation_required', function() {
          validateField($(this));
      });

      $(document).on('click', '#alumni_submit', function(e) {
          e.preventDefault();

          var current_form_id = '#' + $(this).closest("form").attr('id');
          var enquiry_formData = new FormData($(current_form_id)[0]);

          var status = validateForm();

          if (status) {
              $("#alumni_submit").prop("disabled", true);
              $(".alumni_loader").css("display", "inline-block");

              $.ajax({
                  url: siteURL + "alumni/alumni_enquire",
                  type: "POST",
                  dataType: "json",
                  data: enquiry_formData,
                  contentType: false,
                  cache: false,
                  processData: false,
                  success: function(success_data) {
                      if (success_data.status == 1) {
                          window.location.href = siteURL + "alumni-thank-you";
                          $(".alumni_loader").css("display", "none");
                          $("#alumni_submit").prop("disabled", false);
                      } else {
                          if (success_data.status == 111) {
                              $('.captcha_error').css('color', 'red').text('Please Fill the Captcha');
                          }
                      }
                  }
              });
          }
      });
  });

  $(document).on('click', 'input[type=text],input[type=email],input[type=number],input[type=checkbox],#state,#course', function(e) {
      $("#alumni_submit").prop("disabled", false);
  });


  /******ALUMNI FORM JS END HERE ***********/




  /******Subscribe Newsletter FORM JS START HERE ***********/

  // $(document).on('click', '#newsletter_submit', function(e) {
  // 		var current_form_id  = '#' + $(this).closest("form").attr('id');
  // 		var enquiry_formData = new FormData($(current_form_id)[0]);
  // 		var status = 1;
  // 		var Email = $("#newsletteremail").val();

  // 		var CheckEmail = isEmail(Email);
  // 		$("#newsletter_form").prop("disabled",!0);
  // 		$(current_form_id + " .validation_required").each(function() {
  // 			if (this.value) {
  // 				$(this).removeClass("error");
  // 			} else {
  //                 $(this).addClass("error");
  //                 status = 0;
  //             }
  //         });
  //         var email = $("#newsletteremail").val().trim();
  //         var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex pattern

  //         if (email === "") {
  //             status = 0;
  //             $(".email_error").css('color', 'red').text('Please enter your email');
  //         } else if (!emailPattern.test(email)) {
  //             status = 0;
  //             $(".email_error").css('color', 'red').text('Please enter a valid email address');
  //         } else {
  //             $(".email_error").text('');
  //         }



  //         if (status) {
  // 			$(".newsleter_loader").css("display","inline-block");
  // 			$.ajax({
  //                 url           : siteURL+"contact/newsletter_enquire",
  //                 type          : "POST",
  // 				dataType      : "json",
  //                 data          : enquiry_formData,
  //                 contentType   : false,
  //                 cache         : false,
  //                 processData   : false,
  //                 success       : function(success_data) {
  //                    if (success_data.status==1) {
  // 					   window.location.href = siteURL+"thank-you";
  // 						$(".newsleter_loader").css("display","none");
  // 						$("#newsletter_form").prop("disabled",!1);
  //                     }
  //                  }
  //             })
  //         }
  //     });


  $(document).ready(function() {
      var validateForm = function() {
          var current_form_id = '#' + $("#newsletter_form").attr('id');
          var status = 1;

          $(current_form_id + " .validation_required").each(function() {
              if (this.value) {
                  $(this).removeClass("error");
              } else {
                  $(this).addClass("error");
                  status = 0;
              }
          });

          var email = $("#newsletteremail").val().trim();
          var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex pattern

          if (email === "") {
              status = 0;
              $(".email_error").css('color', 'red').text('Please enter your email');
          } else if (!emailPattern.test(email)) {
              status = 0;
              $(".email_error").css('color', 'red').text('Please enter a valid email address');
          } else {
              $(".email_error").text('');
          }

          return status;
      };

      $(document).on('keyup change blur', '.validation_required', function() {
          validateForm();
      });

      $(document).on('click', '#newsletter_submit', function(e) {
          e.preventDefault();

          var current_form_id = '#' + $(this).closest("form").attr('id');
          var enquiry_formData = new FormData($(current_form_id)[0]);

          var status = validateForm();

          if (status) {
              $("#newsletter_form").prop("disabled", true);
              $(".newsleter_loader").css("display", "inline-block");

              $.ajax({
                  url: siteURL + "contact/newsletter_enquire",
                  type: "POST",
                  dataType: "json",
                  data: enquiry_formData,
                  contentType: false,
                  cache: false,
                  processData: false,
                  success: function(success_data) {
                      if (success_data.status == 1) {
                          window.location.href = siteURL + "thank-you";
                          $(".newsleter_loader").css("display", "none");
                          $("#newsletter_form").prop("disabled", false);
                      }
                  }
              });
          }
      });
  });


  $(document).on('click', '.newsletter_email', function(e) {
      $("#newsletter_form").prop("disabled", !1);
  });






  /******Subscribe Newsletter FORM JS START HERE ***********/

  $(document).on('click', '#newsletter_submitmob', function(e) {
      var current_form_id = '#' + $(this).closest("form").attr('id');
      var enquiry_formData = new FormData($(current_form_id)[0]);
      var status = 1;
      var Email = $("#newsletteremailmob").val();

      var CheckEmail = isEmail(Email);
      $("#newsletter_formmob").prop("disabled", !0);
      $(current_form_id + " .validation_required").each(function() {
          if (this.value) {
              $(this).removeClass("error");
          } else {
              $(this).addClass("error");
              status = 0;
          }
      });
      if (!CheckEmail && Email) {
          status = 0;
          $(current_form_id + '_email_error').css('color', 'red').text('Please Enter a valid Email address');
      } else {
          $(current_form_id + '_email_error').text('');
      }



      if (status) {
          $(".newsleter_loader").css("display", "inline-block");
          $.ajax({
              url: siteURL + "contact/newsletter_enquire",
              type: "POST",
              dataType: "json",
              data: enquiry_formData,
              contentType: false,
              cache: false,
              processData: false,
              success: function(success_data) {
                  if (success_data.status == 1) {
                      window.location.href = siteURL + "thank-you";
                      $(".newsleter_loader").css("display", "none");
                      $("#newsletter_formmob").prop("disabled", !1);
                  }
              }
          })
      }
  });

  $(document).on('click', '.newsletter_emailmob', function(e) {
      $("#newsletter_formmob").prop("disabled", !1);
  });


  document.addEventListener('keypress', function(e) {
      if (e.keyCode === 13 || e.which === 13) {
          e.preventDefault();
          return false;
      }

  });
  /******Subscribe Newsletter JS END HERE ***********/


  /******CURRENT OPENING FORM JS END HERE ***********/
  $(document).on('click', '#openingform_submit', function(e) {
      var current_form_id = '#' + $(this).closest("form").attr('id');
      var enquiry_formData = new FormData($(current_form_id)[0]);
      var status = 1;
      var Email = $("#ca_email").val();
      var phone = $("#ca_phone").val();
      var CheckPhone = mobilenumber(phone);
      var CheckEmail = isEmail(Email);
      $("#openingform_submit").prop("disabled", !0);
      $(current_form_id + " .validation_required").each(function() {
          if (this.value) {
              $(this).removeClass("error");
          } else {
              $(this).addClass("error");
              status = 0;
          }
      });
      if (!CheckEmail && Email) {
          status = 0;
          $(current_form_id + '_email_error').css('color', 'red').text('Please Enter a valid Email address');
      } else {
          $(current_form_id + '_email_error').text('');
      }


      if (!CheckPhone && phone) {
          status = 0;
          $(current_form_id + '_phone_error').css('color', 'red').text('Please Enter a 10 digit mobile number');
      } else {
          $(current_form_id + '_phone_error').text('');
      }


      if (status) {
          $(".opening_loader").css("display", "inline-block");
          $.ajax({
              url: siteURL + "contact/current_opening_enquire",
              type: "POST",
              dataType: "json",
              data: enquiry_formData,
              contentType: false,
              cache: false,
              processData: false,
              success: function(success_data) {
                  if (success_data.status == 1) {
                      window.location.href = siteURL + "thank-you";
                      $(".opening_loader").css("display", "none");
                      $("#openingform_submit").prop("disabled", !1);
                  } else {
                      if (success_data.status == 111) {
                          $('.openingcaptcha_error').css('color', 'red').text('Please Fill the Captcha');
                      }
                  }
              }
          })
      }
  });

  $(document).on('click', 'input[type=text],input[type=email],input[type=number],input[type=checkbox]', function(e) {
      $("#openingform_submit").prop("disabled", !1);
  });

  /******CURRENT OPENING FORM JS END HERE ***********/



  /******TESTIMONIALS FORM JS START HERE ***********/
  $(document).on('click', '.testimonial_btn', function(e) {
      var id = $(this).attr('id');
      $.ajax({
          url: siteURL + "testimonial/get_testimonialData",
          type: "POST",
          dataType: "json",
          data: {
              testimonial_id: id
          },
          async: true,
          dataType: 'json',
          success: function(success_data) {
              if (success_data.data) {
                  $('#model_show').html(success_data.data);
                  $("#exampleModal" + id).modal('show');
              }
          }
      })

  });

  /******TESTIMONIALS FORM JS END HERE ***********/

  /*****************  FUNCTION FOR CHECK EMAIL START HERE **************/
  function isEmail(email) {
      var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
      return regex.test(email);
  }

  function mobilenumber(userstrtxt) {
      var phoneno = /^[0-9]{0,10}$/;
      if (userstrtxt.match(phoneno)) {
          return true;
      } else {
          return false;
      }
  }
  $(document).ready(function() {
      $('.numbers').keyup(function() {
          this.value = this.value.replace(/[^0-9\.]/g, '');
      });
  });
  /*****************  FUNCTION FOR CHECK EMAIL END HERE **************/