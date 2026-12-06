( function( $ ){
    $( document ).ready( function(){

      $( '.best-shop-btn-get-started' ).on( 'click', function( e ) {
          e.preventDefault();
          var $button = $( this );
          var originalText = $button.html();
          $button.html( 'Processing... Please wait' ).addClass( 'updating-message' );

          $.post(
              best_shop_ajax_object.ajax_url,
              {
                  action: 'install_act_plugin',
                  nonce:  best_shop_ajax_object.nonce
              },
              function( response ) {
                  if ( response && response.success ) {
                      location.href = 'themes.php?page=advanced-import';
                  } else {
                      $button.html( originalText ).removeClass( 'updating-message' );
                  }
              }
          ).fail( function() {
              $button.html( originalText ).removeClass( 'updating-message' );
          } );
      } );

      // Dismiss theme admin notice permanently via AJAX (text link only; X button closes temporarily)
      $( document ).on( 'click', '.best-shop-admin-notice .best-shop-dismiss-link', function( e ) {
          e.preventDefault();
          var $notice = $( this ).closest( '.best-shop-admin-notice' );
          var nonce   = $notice.data( 'nonce' );
          var ajaxUrl = ( typeof best_shop_ajax_object !== 'undefined' && best_shop_ajax_object.ajax_url )
              ? best_shop_ajax_object.ajax_url
              : ( typeof ajaxurl !== 'undefined' ? ajaxurl : '' );

          if ( ajaxUrl && nonce ) {
              $.post( ajaxUrl, {
                  action: 'best_shop_dismiss_admin_notice',
                  nonce:  nonce
              } );
          }

          $notice.fadeTo( 150, 0, function() {
              $( this ).slideUp( 150, function() {
                  $( this ).remove();
              } );
          } );
      } );
    } );

}( jQuery ) );