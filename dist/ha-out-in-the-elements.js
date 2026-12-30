/*! Out in the Elements 0.4.5. Weather, sky and garden cards for Home Assistant. Testing project, human recipe cooked with AI. Built with Claudio :) MIT license. */

(() => {
"use strict";

const BUNDLE = {"name":"Out in the Elements","version":"0.4.5"};

const WORDS = {
"en": {"language":"English","cards":{"solar":{"name":"Sun","line":"The sun on its path, how today's light compares with a clear sky, and when you need sunscreen."},"lunar":{"name":"Moon","line":"The moon over your home tonight, with a heads-up before eclipses, meteors and supermoons."},"temperature":{"name":"Temperature","line":"Is it warmer than yesterday? And what does it really feel like out there? Best with a black globe."},"wind":{"name":"Wind","line":"The wind as it blows, a wind rose with where it came from, and a warning before things fly away."},"rain":{"name":"Rain","line":"Your rain as moving water: every drop makes a wave, every total adds a layer."},"lightning":{"name":"Lightning","line":"The storm around your home, strike by strike, and whether it's coming or leaving."},"plant":{"name":"Plants","line":"See who is thirsty: soil moisture as plants that stand up, or don't."},"forecast":{"name":"Forecast","line":"The next days from your own weather service: warmth, rain, wind and sun. Tap a day to see its hours."},"landscape":{"name":"Landscape","line":"Your whole weather station as one view out of the window, full screen. Sky events take over the scene."},"dial":{"name":"Dial","line":"Your whole weather station on a clock made of light: 24 hours of sun, moon, heat, wind and rain."}},"texts":{"solar":{"sky_clear":"Clear sky","sky_light_cloud":"Light cloud","sky_cloudy":"Cloudy","sky_overcast":"Heavy overcast","sky_low_sun":"Low sun","sky_twilight":"Twilight","sky_night":"Sun is down","sky_unknown":"Daylight","detail_day":"{clarity}% of the sun you could have now","detail_low_sun":"Only {elevation}° above the horizon","detail_night":"Sunrise at {sunrise}","detail_unknown":"Sunset at {sunset}","chart_max":"Clear-sky max","chart_measured":"{radiation} W/m² measured","chart_possible":"{possible} possible","horizon_now":"{radiation} W/m²","horizon_max":"of {possible} possible","field_sunrise":"Sunrise","field_sunset":"Sunset","field_dawn":"Dawn","field_noon":"Solar noon","field_dusk":"Dusk","field_daylight":"Daylight","field_azimuth":"Sun direction","field_elevation":"Sun height","field_moonrise":"Moonrise","field_moonset":"Moonset","field_moon_phase":"Moon","points":"N,NE,E,SE,S,SW,W,NW","moon_new":"New moon","moon_waxing_crescent":"Waxing crescent","moon_first_quarter":"First quarter","moon_waxing_gibbous":"Waxing gibbous","moon_full":"Full moon","moon_waning_gibbous":"Waning gibbous","moon_last_quarter":"Last quarter","moon_waning_crescent":"Waning crescent","light_label":"Light","light_value":"{lux} lx, {light_state}","light_dark":"dark","light_twilight":"twilight","light_dull":"dull daylight","light_bright":"bright daylight","light_direct":"direct sun","mark_dusk":"Dusk","mark_office":"Office","mark_overcast":"Overcast","mark_sun":"Full sun","uv_label":"UV","uv_low":"Low","uv_moderate":"Moderate","uv_high":"High","uv_very_high":"Very high","uv_extreme":"Extreme","uv_low_msg":"No protection needed","uv_moderate_msg":"Protection needed: hat and SPF 30","uv_high_msg":"Protection needed: find shade around midday","uv_very_high_msg":"Extra protection: avoid the midday sun","uv_extreme_msg":"Extra protection: stay out of the sun","uv_alert_title":"UV {uv}, {uv_level}","uv_low_alert":"No protection needed","uv_moderate_alert":"Hat and SPF 30","uv_high_alert":"Find shade at midday","uv_very_high_alert":"Avoid the midday sun","uv_extreme_alert":"Stay out of the sun","no_sensor":"Choose at least one sensor in the card settings"},"lunar":{"moon_new":"New moon","moon_waxing_crescent":"Waxing crescent","moon_first_quarter":"First quarter","moon_waxing_gibbous":"Waxing gibbous","moon_full":"Full moon","moon_waning_gibbous":"Waning gibbous","moon_last_quarter":"Last quarter","moon_waning_crescent":"Waning crescent","detail_up":"Up until {moonset}","detail_down":"Rises at {moonrise}","detail_always_up":"Up all day","detail_always_down":"Below the horizon all day","lit":"lit","field_moonrise":"Moonrise","field_moonset":"Moonset","field_dark":"Dark sky","field_highest":"Highest","field_elevation":"Moon height","field_azimuth":"Moon direction","field_distance":"Distance","field_age":"Moon age","field_new":"New moon","field_full":"Full moon","field_sunset":"Sunset","field_sunrise":"Sunrise","field_clouds":"Clouds","dark_none":"None","age_days":"{days} days","month_tonight":"Tonight","month_new":"New moon {date}","month_full":"Full moon {date}","month_back":"Back","month_forward":"Forward","bar_days":"{in}, {date}","bar_today":"Today at {start}","bar_evening":"Tonight at {start}","bar_tonight":"Tonight at {start}","bar_all_day":"Today, {time}","bar_soon":"In {minutes} min","bar_now":"Now, until {end}","bar_preview":"Preview","wiki_link":"Wikipedia: {page}","cloud_note":"Clouds {clouds}%, may be hidden","ev_lunar_total":"Total lunar eclipse","ev_lunar_partial":"Partial lunar eclipse","ev_solar":"Solar eclipse","ev_super":"Supermoon","ev_blue":"Blue moon","ev_black":"Black moon","ev_harvest":"Harvest moon","ev_shine":"Earthshine","ev_meteor":"{shower}","ev_pair":"{planet1} and {planet2}","ev_occ":"Moon covers {planet}","ev_aurora":"Northern lights","ev_aurora_south":"Southern lights","ev_iss":"Space station","ev_season_spring":"Spring equinox","ev_season_summer":"Summer solstice","ev_season_autumn":"Autumn equinox","ev_season_winter":"Winter solstice","lunar_blood":"Blood moon","lunar_before":"Starts at {start}","lunar_in":"Shadow moving in","lunar_total":"Total until {total_end}","lunar_out":"Shadow leaving","lunar_after":"Over at {end}","solar_before":"Starts at {start}","solar_during":"{covered}% of the sun covered","solar_after":"Over at {end}","super_a":"{percent}% wider than the smallest","super_b":"Rises at {moonrise}","blue_a":"Second full moon of the month","blue_b":"Rises at {moonrise}","black_a1":"The moon on its way around","black_a2":"The lit side faces away from us","black_b":"Dark from {start} to {end}","harvest_a":"{day}: rises at {rise}","harvest_b":"Rises at {moonrise}","shine_a":"Light from Earth on the dark side","shine_evening":"Look {direction} after sunset","shine_morning":"Look {direction} before sunrise","meteor_a":"Best from {start} to {end}","meteor_b":"Up to {rate} an hour, moon {moon_lit}% lit","pair_a":"{separation}° apart","pair_evening":"Look {direction} from {start}","pair_morning":"Look {direction} until {end}","occ_before":"Disappears at {start}","occ_hidden":"Hidden for {minutes} minutes","occ_after":"Back at {end}","aurora_a":"Activity {level}, needed here {needed}","aurora_b":"Look {direction}, away from city lights","iss_a":"{minutes} minutes, up to {height}° high","iss_ground":"Moving from {from} to {to}","iss_orbit":"About 420 km up, at 27,600 km/h","season_a":"Path of the sun over {name}","season_equal":"Day and night are almost equal","season_longest":"The longest day of the year","season_shortest":"The shortest day of the year","label_sun":"Sun","label_earth":"Earth","label_moon":"Moon","label_sunset":"Sunset","label_needed":"Needed here","label_dashed":"Dashed circle:","label_moon_size":"full moon size","label_highest":"{height}° at its highest","label_rises":"Rises","label_top":"Highest","label_fades":"Fades","planet_venus":"Venus","planet_mars":"Mars","planet_jupiter":"Jupiter","planet_saturn":"Saturn","shower_quadrantids":"Quadrantids","shower_lyrids":"Lyrids","shower_eta_aquariids":"Eta Aquariids","shower_perseids":"Perseids","shower_orionids":"Orionids","shower_leonids":"Leonids","shower_geminids":"Geminids","dir_n":"north","dir_ne":"northeast","dir_e":"east","dir_se":"southeast","dir_s":"south","dir_sw":"southwest","dir_w":"west","dir_nw":"northwest","points":"N,NE,E,SE,S,SW,W,NW"},"temperature":{"much_warmer":"Much warmer today","warmer":"Warmer today","same":"Like yesterday","colder":"Colder today","much_colder":"Much colder today","damper":"More humid today","drier":"Drier today","level_freezing":"Freezing","level_cold":"Cold","level_chilly":"Chilly","level_mild":"Mild","level_warm":"Warm","level_hot":"Hot","detail_more":"{diff} more than yesterday at this time","detail_less":"{diff} less than yesterday at this time","detail_same":"The same as yesterday at this time","detail_none":"No values from yesterday yet","note_air":"air","note_humidity":"humidity {humidity}","note_max":"max {max}","feels_like":"Feels like","feels_deadly_cold":"Dangerous cold","feels_very_cold":"Very cold","feels_cold":"Cold","feels_chilly":"Chilly","feels_cool":"Cool","feels_good":"Comfortable","feels_warm":"Warm","feels_hot":"Hot","feels_very_hot":"Very hot","feels_deadly_hot":"Dangerous heat","sun_adds":"the sun adds {n}","sky_takes":"the clear sky takes {n}","wind_takes":"the wind takes {n}","damp_adds":"humidity adds {n}","dry_takes":"dry air takes {n}","why_none":"About the same as the air","why_colder":"{n} colder than the air","why_warmer":"{n} warmer than the air","why_station":"As your station works it out","step_air":"Air","step_sun":"Sun","step_sky":"Night sky","step_humidity":"Humidity","step_wind":"Wind","day_0":"Today","day_1":"Yesterday","day_2":"{weekday}","last_0":"Last 24 h","last_1":"24 h before","last_2":"48 h before","humidity":"Humidity {humidity}","dew":"dew point {dew}","field_min":"Lowest today","field_max":"Highest today","field_average":"Average today","field_dew":"Dew point","field_humidity":"Humidity","field_yesterday":"Yesterday now","field_before":"{weekday} now","field_shade":"Feels, in the shade","field_sun":"Feels, in the sun","field_feels_max":"Felt at most","field_feels_min":"Felt at least","field_globe":"Black globe","field_wbgt":"WBGT","field_radiant":"Radiant heat","field_station":"Station says","field_wind":"Wind","now":"Now","alert_title":"Heat stress","alert_msg":"Drink, slow down. {shade} in the shade.","alert_title_cold":"Bitter cold","alert_msg_cold":"Cover your hands and face.","alert_title_frost":"Frost risk","alert_msg_frost":"{temperature} now. Cover the plants.","no_sensor":"Choose a temperature sensor in the card settings."},"wind":{"force_0":"Calm","force_1":"Light air","force_2":"Light breeze","force_3":"Gentle breeze","force_4":"Moderate breeze","force_5":"Fresh breeze","force_6":"Strong breeze","force_7":"Near gale","force_8":"Gale","force_9":"Strong gale","force_10":"Storm","force_11":"Violent storm","force_12":"Hurricane","detail":"From the {from}","detail_up":"From the {from}, picking up","detail_down":"From the {from}, easing","detail_calm":"Lately mostly from the {main}","detail_none":"No direction right now","gusts":"gusts {gust}","n":"north","ne":"northeast","e":"east","se":"southeast","s":"south","sw":"southwest","w":"west","nw":"northwest","field_speed":"Wind","field_gust":"Gusts","field_max":"Max today","field_average":"Average, {time}","field_direction":"Direction","field_main":"Mostly from","field_force":"Beaufort","field_name":"Wind name","letters":"N E S W","now":"Now","pressure":"Pressure","soon":"Usually means","soon_storm":"A storm","soon_more":"More wind","soon_less":"Calmer weather","soon_same":"No change","alert_title":"Strong gusts","alert_msg":"{gust} now. Secure what can fly away.","alert_title_storm":"Storm gusts","alert_msg_storm":"{gust} now. Stay away from trees.","alert_title_drop":"Wind on its way","alert_msg_drop":"Pressure fell {change} in 3 hours.","no_sensor":"Choose a wind speed sensor in the card settings."},"rain":{"rain_drizzle":"Drizzle","rain_light":"Light rain","rain_moderate":"Moderate rain","rain_heavy":"Heavy rain","rain_very_heavy":"Very heavy rain","rain_burst":"Cloudburst","rain_stopped":"Rain stopped","dry_for":"Dry for {time}","dry_unknown":"No rain","detail_since":"Raining since {start}","detail_today":"{today} so far today","detail_hour":"{hour} over the last hour","detail_stopped":"At {end}, after {event}","detail_last":"Last rain on {date}, {end}","detail_last_today":"Last rain at {end}","detail_last_day":"Last rain on {date}","detail_none":"Nothing measured lately","now_peak":"peak {peak} at {peak_time}","now_today":"today","field_rate":"Intensity","field_hour":"Last hour","field_today":"Today","field_h24":"24 hours","field_event":"This event","field_last_event":"Last event","field_week":"This week","field_month":"{month}","field_year":"{year}","field_total":"Total","field_peak":"Peak","short_days":"{days} d {hours} h","short_hours":"{hours} h","days_title":"Last 30 days","days_wet":"rain on {days} days","axis_now":"Now","axis_today":"Today","alert_title":"{rate}, {level}","alert_heavy":"intense","alert_heavy_msg":"Roads may be slippery","alert_very_heavy":"very intense","alert_very_heavy_msg":"Water on the roads","alert_burst":"extreme","alert_burst_msg":"Risk of flooding","no_sensor":"Choose the rain rate or the daily rain sensor in the card settings"},"lightning":{"storm_close":"Storm very close","storm_coming":"Storm coming closer","storm_leaving":"Storm moving away","storm_area":"Storm in the area","storm_over":"Storm over","quiet":"No lightning","offline":"No data","detail_count":"{last30} in 30 minutes","detail_thunder":"Thunder {thunder} later","detail_far":"Thunder too far to hear","detail_last_today":"Last strike at {last}","detail_last":"Last storm {date}","detail_none":"Nothing measured so far","detail_offline":"The sensor is not answering","now_ago":"{min} min ago","now_just":"just now","now_storm":"in this storm","now_today":"today","now_quiet":"without storms","strikes_one":"{n} strike","strikes_many":"{n} strikes","chart_90":"Last hour and a half","chart_hours":"Last {hours} hours","chart_days":"Storm days: {days}","drift_in":"Toward you, {speed}","drift_out":"Moving away, {speed}","period_30":"Last 30 days","period_90":"Last 3 months","period_365":"Last 12 months","axis_60":"1 hour ago","axis_30":"30 min","axis_now":"Now","axis_today":"Today","field_last30":"Last 30 min","field_today":"Strikes today","field_closest":"Closest today","field_thunder":"Thunder","field_speed":"Speed","field_arrival":"Here around","field_last":"Last strike","field_year":"{period}","field_days":"Storm days","field_peak_day":"Stormiest day","field_year_closest":"Closest","thunder_far":"Too far","alert_far":"Keep an eye on it","alert_near":"Get ready to go inside","alert_close":"Stay inside","alert_clear":"All clear","alert_arrival":"Here around {arrival}","alert_wait":"Clear in {wait} min","alert_clear_msg":"30 min without a close strike","line_quiet":"{days} since the last storm","no_sensor":"Choose the strikes sensor and the distance sensor in the card settings"},"plant":{"alert_names":"Needs water: {plants}","alert_count":"{count} plants need water","alert_dry":"Time to water","alert_urgent":"Water now","wet_names":"Too wet: {plants}","wet_count":"{count} plants are too wet","wet_message":"Let it dry","all_happy":"All happy","all_fine":"Doing fine","thirsty_one":"1 plant is thirsty","thirsty_many":"{count} plants are thirsty","thirsty_all":"All thirsty","soaked_one":"1 plant is too wet","soaked_many":"{count} plants are too wet","detail_many":"Driest: {driest}, {value}","detail_wet":"Wettest: {wettest}, {value}","detail_one":"Soil moisture {value}","detail_none":"No values from the sensors","state_withered":"Almost gone","state_wilting":"Thirsty","state_okay":"Doing fine","state_good":"Happy","state_thriving":"Thriving","state_soaked":"Too wet","state_unknown":"No answer","watered_on":"Watered {when}","watered_now":"Just now","watered_unknown":"No date yet","no_plants":"Add your first plant in the card settings"},"forecast":{"next":"Next days","back":"Back to now","wait":"Waiting for the forecast","none":"No forecast from this service","no_sensor":"Choose your weather service in the settings of this card.","today":"today","tomorrow":"tomorrow","tonight":"tonight","on":"on {day}","sun_hours":"{n} h","up_to":"Tomorrow up to {v}","rain_from":"Rain from {time}","rain_until":"Rain until {time}","rain_day":"Rain {when}","snow_from":"Snow from {time}","snow_until":"Snow until {time}","snow_day":"Snow {when}","dry":"No rain {when}","dry_days":"No rain for {n} days","dry_until":"At least until {day}","rain_total":"{v} over {n} days","rain_most":"most {when}","rain_chance":"{v} chance","much_warmer":"Much warmer tomorrow","warmer":"Warmer tomorrow","same":"About the same tomorrow","colder":"Colder tomorrow","much_colder":"Much colder tomorrow","diff_more":"{diff} more than today","diff_less":"{diff} less than today","diff_same":"Same high as today","warmest":"warmest {when}","coldest":"coldest {when}","line_temperature":"Tomorrow {high} / {low}","all_more":"Tomorrow {diff} warmer","all_less":"Tomorrow {diff} colder","all_same":"Tomorrow much like today","wind_storm":"Stormy {when}","wind_strong":"Strong wind {when}","wind_most":"Windiest {when}","wind_calm":"Calm days ahead","gusts":"Gusts up to {v}","winds":"Wind up to {v}","sun_day":"Sunny {when}","sun_some":"Some sun {when}","sun_none":"Cloudy for {n} days","sun_most":"Most sun {when}","sun_no":"No sun {when}","line_sun":"Tomorrow {v} of sun","uv_up":"UV up to {v}","night_clear":"Clear sky tonight","night_some":"Some clouds tonight","night_cloudy":"Cloudy tonight","night_best":"Best night: {day}","night_first":"Clearest of {n} nights","nights":"The next {n} nights","storm_day":"Storms possible {when}","storm_time":"Between {from} and {to}","storm_none":"No storms in sight","storm_days":"For the next {n} days","frost_day":"Frost {when}","frost_maybe":"Frost possible {when}","frost_low":"Down to {v}","water_none":"No need to water","water_rain":"{v} of rain {when}","line_water":"{v} {when}, don't water","field_high":"High","field_low":"Low","field_rain":"Rain","field_chance":"Rain chance","field_wind":"Wind","field_gust":"Gusts","field_dir":"Wind from","field_sun":"Sun","field_uv":"UV","field_cloud":"Clouds","field_sunrise":"Sunrise","field_sunset":"Sunset","field_long":"Daylight","field_moonrise":"Moonrise","field_moonset":"Moonset","field_lit":"Moon lit","field_clear":"Clear sky","field_dark":"Dark from","field_light":"Dark until"},"dashboard":{"same":"Same as yesterday at this time","warmer":"{n} warmer than yesterday","colder":"{n} colder than yesterday","warmer_by":"{n} warmer","colder_by":"{n} colder","than_yesterday":"than yesterday at this time","today_span":"Today {min} to {max}","tip_at":"{temperature} at {time}","tip_felt":"Felt like {temperature}","tip_yesterday":"Yesterday {temperature}","tip_forecast":"Forecast","own_station":"Station","rain_none":"No rain today","rain_now":"Raining, {rate}","rain_right":"Rain now","rate_now":"{rate} right now","rain_total":"{n} of rain","rain_week":"{n} this week","rain_week_long":"Rain this week","rain_month":"{n} in {month}","away":"{distance} away","strikes_one":"{n} strike today","strikes_many":"{n} strikes today","sun_sets":"Sets {time}","sun_uv":"UV {uv}, sets {time}","moon_lit":"{n}% lit","lit_rises":"{n}% lit, rises {time}","lit_sets":"{n}% lit, sets {time}","today":"today","tomorrow":"tomorrow","today_at":"today at {time}","tomorrow_at":"tomorrow at {time}","now_until":"now, until {time}","in_days":"in {n} days","visible":"Visible now","rises_at":"Rises at {time}","gone":"Gone","high":"{height}° high","where":"In the {direction}, {height}° high","look":"Look {direction}, {height}° high","starts":"Starts","copper":"All copper","light_back":"Light returns","over":"Over","sets":"Sets","from":"From","until":"Until","best_from":"Best from","calm":"Calm","storm":"Storm","no_glasses":"No glasses needed","glasses":"Only with eclipse glasses","lie_back":"Lie back and look up, no telescope needed","moon_wide":"A full moon is 0.5° wide","binoculars":"Both fit in one view with binoculars","note_shadow":"Dotted line: Earth's shadow","note_smallest":"Dotted line: the smallest full moon","an_hour":"meteors an hour","of_nine":"of 9","above":"high","no_sensor":"Choose your sensors in the card settings."}},"editor":{"all":{"name":"Title (empty = no title)","show_header":"Show title and time","language":"Language","units":"Units","auto":"Same as Home Assistant","look":"Look","layout":"Layout","fields":"Values","motion":"Motion","full":"Full","calm":"Calm, for wall tablets","still":"None","plain":"Theme colors","alert":"Show a warning bar on top","alert_color":"Bar color","level":"Follow the level","red":"Always red","_sensors":"Sensors","_look":"Look","_show":"What to show","_alert":"Warning bar","_default":"Default","latitude":"Latitude","longitude":"Longitude","time_zone":"Time zone","_loc":"Location (empty = Home Assistant location)","horizon":"Horizon","wind_entity":"Wind speed","lines":"Lines","stripes":"Stripes","_t_values":"Names of the values","_t_alert":"Warning texts","_forecast":"Forecast","weather_entity":"Weather service","forecast":"Last line about tomorrow. A tap turns the card.","forecast_days":"Days to show"},"solar":{"radiation_entity":"Solar radiation sensor (W/m²)","lux_entity":"Lux sensor","uv_entity":"UV index sensor","chart":"Main chart","light_style":"Light style","uv_style":"UV style","light_hide_below":"Hide light below (lx)","uv_hide_below":"Hide UV below","accent_color":"Accent color","_sky":"Sky and chart texts","_light":"Light texts","_uv":"UV texts and messages","clarity":"Measured vs. clear sky","arc":"Sun arc","none":"Hidden","segment_colors":"Segment colors","zones":"One color per zone","accent":"Shades of the accent color","bar":"Bar","segments":"Segments","sky":"Sky strip","rays":"Sun rays","uv_alert":"Show a warning bar on top","uv_alert_from":"Show it from UV index","uv_alert_color":"Bar color","uv_alert_pulse":"Pulse the warning icon","uv_alert_hide_row":"Hide the UV row while the bar is on","level":"Follow the UV level","_al":"UV alert","_alert":"UV alert texts","text":"Text only","pill":"Number and message","scale":"Color scale","horizon_style":"Horizon look","horizon_fields":"Values under the horizon","moon":"Show the moon","scene":"Sky colors","plain":"Plain, theme colors","_hor":"Horizon","_horizon":"Horizon and moon texts"},"lunar":{"_moon":"Moon and month","horizon":"Show the moon horizon","month":"Show the moon phases","month_style":"Moon phases style","strip":"Style 1: whole month","week":"Style 2: big moons, a week at a time","phases":"Style 3: main phases only","fields":"Values under the horizon","_ev":"Sky events","event_bar":"Countdown bar on top","wiki":"Wikipedia link at the bottom","event_days":"Announce events this many days before","diagram_days":"Open the diagram this many days before","event_view":"Where the event scene goes","replace":"In place of the horizon","stack":"Above the horizon","event_color":"Bar color","event":"Each event has its own","calm":"Calm: full for 20 seconds, then slow","still":"Still","preview_event":"Preview an event (turn off when done)","none":"Off","_pick":"What to show for each event","both":"Both: diagram, then effect","diagram":"Diagram only","effect":"Effect only","off":"Never","lunar":"Lunar eclipse","solar":"Solar eclipse","super":"Supermoon","blue":"Blue moon","black":"Black moon","harvest":"Harvest moon","shine":"Earthshine","meteor":"Meteor showers","pair":"Planets close together","occ":"Moon covers a planet","aurora":"Northern lights","iss":"Space station","season":"Equinox and solstice","field_icons":"Icons next to the values","_icons":"Icons","_live":"Live data (optional)","clouds":"Draw clouds from the forecast","iss_entity":"Space station passes sensor","aurora_entity":"Northern lights sensor","aurora_from":"Northern lights from (0 = automatic)","_t_moon":"Moon and month texts","_t_events":"Event names and bar texts","_t_scenes":"Event scene texts","_t_words":"Labels, planets and directions"},"temperature":{"temp_entity":"Temperature","humidity_entity":"Humidity","globe_entity":"Black globe temperature (BGT)","feels_entity":"Feels like of your station (optional)","wbgt_entity":"WBGT (optional)","globe_size":"Size of the globe (mm)","feels":"Feels like","feels_sun":"In the sun, with the black globe","feels_shade":"In the shade","feels_station":"As my station says","feels_none":"Hidden","steps":"Show how it adds up: sun, humidity, wind","ridges":"Ridges","layout":"Chart","both":"Temperature and humidity","temperature":"Temperature only","humidity":"Humidity only","none":"No chart","window":"Compare","window_day":"Midnight to midnight","window_rolling":"The last 24 hours","units_C":"Celsius","units_F":"Fahrenheit","days":"The three days, with lowest and highest","field_before":"Two days ago now","heat_from":"Heat from (°C, perceived)","cold_from":"Cold from (°C, perceived)","frost":"Warn about frost, too","frost_from":"Frost from (°C, air)","_feels":"Feels like","_t_words":"Title texts","_t_feels":"Texts for feels like"},"wind":{"gust_entity":"Gusts","max_entity":"Strongest gust today (optional)","direction_entity":"Direction","pressure_entity":"Pressure (optional)","sky":"Sky","both":"Rose and chart","chart":"Chart only","layout_rose":"Rose only","rose":"Wind rose","petals":"Petals: how often it came from each side","trail":"Trail: how it turned, hour by hour","window":"Period","window_12":"12 hours","window_24":"24 hours","window_48":"2 days","window_168":"7 days","units_bft":"Beaufort","units_km/h":"km/h","units_m/s":"m/s","units_mph":"mph","units_kn":"Knots","field_average":"Average","alert_from":"Show it from gusts of (km/h)","drop_from":"Or when the pressure drops by (hPa in 3 hours)","_t_wind":"Wind texts"},"rain":{"mm":"Millimeters","in":"Inches","rate_entity":"Rain rate (intensity)","state_entity":"Raining now (on/off)","hourly_entity":"Last hour","daily_entity":"Today","h24_entity":"Last 24 hours","event_entity":"Rain event","weekly_entity":"Week","monthly_entity":"Month","yearly_entity":"Year","total_entity":"Total","layers":"Layers","both":"Horizon on layers","rain_style":"How the rain looks","drip":"Drips","drops":"Drops","dots":"Dots","reflection":"Wet ground that reflects","window":"Hours in the chart","rows":"Layers, from top to bottom","days":"Last 30 days","totals":"Week, month and year","alert_from":"Show it from (mm/h)","level":"Follow the intensity","_t_rain":"Rain texts","w_auto":"Follow the rain","w_3":"3 hours","w_12":"12 hours","w_24":"24 hours","w_72":"3 days","w_192":"8 days"},"lightning":{"km":"Kilometers","mi":"Miles","strikes_entity":"Number of strikes","distance_entity":"Distance of the last strike","time_entity":"Time of the last strike (optional)","soft":"Soft","flat":"Flat","line":"Line","both":"Horizon and hanging bolts","horizon":"Horizon only","bolts":"Hanging bolts only","light":"Light","sun":"Follow the sun","day":"Always day","sunset":"Always sunset","night":"Always night","quiet":"When there is no storm","card":"Whole card, with the last months","row":"One line","hidden":"Hide the card","fields":"Values during a storm","quiet_fields":"Values on quiet days","alert":"Show a bar on top","alert_from":"Show it","any":"With every storm","near":"From 20 km","close":"From 10 km","_alert":"Bar on top","_t_storm":"Storm texts","_t_alert":"Bar texts","f_year":"Strikes, last 12 months","f_year_closest":"Closest, last 12 months"},"plant":{"show_header":"Show the title and the summary","_plants":"Plants","_add":"Add a plant: choose its moisture sensor","_full":"One card has room for {n} plants. For more, add another card.","_up":"Move up","_down":"Move down","_remove":"Remove","entity":"Moisture sensor","plant_name":"Name","plant":"Plant or flower","place":"Where it stands","mount":"How it stands or hangs","color":"Flower or fruit color","pot_color":"Pot color","message":"Message when it is dry (empty = the message of the card)","dry_below":"Dry below (%)","thriving_above":"Thriving above (%)","too_wet_above":"Too wet above (%)","_limits":"Moisture limits","_own":"Own moisture limits","_alert":"Banner","_t_alert":"Banner texts","_t_title":"Summary texts","_t_state":"One plant alone","_t_watered":"Last watering texts","_watered":"Last watering","_auto_kind":"From the name","look":"Background","scene":"Sky, day and night","plain":"None, theme colors","ground":"Ground","g_auto":"Soil outdoors, shelf when all are in pots","g_soil":"Soil","g_shelf":"Shelf","percent":"Percentage","below":"Under the plant","above":"Over the plant","none":"Hidden","states":"How plants change","s_5":"5 states","s_3":"3 states","s_smooth":"Smoothly, with every percent","full":"Gentle breeze","alert":"Show a banner when a plant is dry","alert_message":"Your message (empty = default)","alert_color":"Banner color","level":"By urgency: yellow, then red","alert_wet":"Show a banner when a plant is too wet","alert_wet_message":"Your message when it is too wet (empty = default)","alert_wet_color":"Banner color when it is too wet","watered":"Style","watering_rise":"It counts as watering when the moisture goes up by (points)","w_both":"Days and date","w_ago":"Days","w_date":"Date","w_weekday":"Weekday and date","w_date_time":"Date and time","w_calendar":"Calendar page","w_none":"Hidden","k_leafy":"Leafy plant","k_monstera":"Monstera","k_fern":"Fern","k_snake":"Snake plant","k_herb":"Basil and herbs","k_tomato":"Tomato","k_cactus":"Cactus","k_bonsai":"Bonsai","k_tulip":"Tulip","k_daisy":"Daisy","k_sunflower":"Sunflower","k_lavender":"Lavender","k_rose":"Rose","k_orchid":"Orchid","k_pothos":"Pothos","k_ivy":"Ivy","k_pearls":"String of pearls","k_hearts":"String of hearts","k_spider":"Spider plant","k_tradescantia":"Tradescantia","k_petunia":"Petunia","k_fuchsia":"Fuchsia","k_ponytail":"Ponytail palm","k_dracaena":"Dracaena","k_weeping":"Weeping fig","k_bleeding":"Bleeding heart","p_ground":"In the ground","p_pot":"Terracotta pot","p_ceramic":"Ceramic vase","p_glass":"Glass jar","p_box":"Wooden box","p_tall":"Tall vase","m_none":"Standing","m_cords":"Hanging on cords","m_shelf":"On a wall shelf","m_stand":"On a plant stand","c_red":"Red","c_orange":"Orange","c_yellow":"Yellow","c_pink":"Pink","c_purple":"Purple","c_blue":"Blue","c_white":"White","c_terracotta":"Terracotta","c_cream":"Cream","c_indigo":"Indigo","c_sage":"Sage","c_black":"Black","c_custom":"Another color","_pick":"Pick the color"},"forecast":{"landscape":"Landscape","rows":"Rows","focus":"What it is about","focus_all":"Everything","focus_temperature":"Temperature","focus_wind":"Wind","focus_rain":"Rain","focus_sun":"Sun","focus_moon":"Moon and clear nights","focus_lightning":"Storms","focus_plants":"Plants: rain and frost","days":"Days to show","hours":"Show the hours of the chosen day","_units":"Units","units":"Temperature","units_C":"Celsius","units_F":"Fahrenheit","wind_units":"Wind","bft":"Beaufort","kn":"Knots","rain_units":"Rain","mm":"Millimeters","in":"Inches","_t_words":"Short words","_t_rain":"Texts for rain and snow","_t_temperature":"Texts for the temperature","_t_wind":"Texts for the wind","_t_sun":"Texts for the sun","_t_moon":"Texts for the nights","_t_lightning":"Texts for storms","_t_plants":"Texts for the plants"},"dashboard":{"show_header":"Show place and time","moon":"Moon","moon_small":"Small","moon_big":"Big","moon_giant":"Giant, with the phases of the month","events":"Sky events","events_full":"Take over the whole scene","events_join":"Join in, at their place in the sky","events_line":"Only one line of text","wind":"Wind","wind_lines":"Lines","wind_stream":"Stream over the hills","wind_trees":"Trees that bend","wind_rose":"Big wind rose","feels_like":"Feels like","feels_like_globe":"Black globe","feels_like_layer":"Layer over the hills","feels_like_person":"Somebody dressed for it","feels_like_steps":"Steps: sun, wind, humidity","view":"View","view_front":"From the front","view_tilt":"Tilted, in 3D","parts":"Parts","parts_moon":"Moon and sky events","parts_forecast":"Forecast","feels_source":"How it is worked out","wind_units":"Wind units","wind_units_bft":"Beaufort","wind_units_kn":"Knots","height":"Height in pixels (auto = fills the screen)","preview_event_none":"Off","preview_event_meteor":"Meteors","preview_event_pair":"Two planets close together","_sky":"Sky and forecast","_t_weather":"Weather texts","_t_sky":"Sun and moon texts","_t_events":"Sky event texts"}}},
"it": {"language":"Italiano","cards":{"solar":{"name":"Sole","line":"Il sole sul suo percorso, quanta luce c'è rispetto a un cielo sereno, e quando serve la crema solare."},"lunar":{"name":"Luna","line":"La luna di stanotte sopra casa tua, con un avviso prima di eclissi, meteore e superlune."},"temperature":{"name":"Temperatura","line":"Fa più caldo di ieri? E quanti gradi senti davvero, là fuori? Dà il meglio con un globo nero."},"wind":{"name":"Vento","line":"Il vento mentre soffia, una rosa dei venti con la sua storia, e un avviso prima che voli via tutto."},"rain":{"name":"Pioggia","line":"La tua pioggia come acqua che si muove: ogni goccia fa un'onda, ogni totale aggiunge uno strato."},"lightning":{"name":"Fulmini","line":"Il temporale intorno a casa, fulmine per fulmine, e se sta arrivando o se ne va."},"plant":{"name":"Piante","line":"Guarda chi ha sete: l'umidità del terreno come piante che stanno su, oppure no."},"forecast":{"name":"Previsioni","line":"I prossimi giorni dal tuo servizio meteo: temperature, pioggia, vento e sole. Tocca un giorno per vedere le sue ore."},"landscape":{"name":"Paesaggio","line":"Tutta la tua stazione meteo in una vista dalla finestra, a schermo intero. Gli eventi del cielo prendono la scena."},"dial":{"name":"Quadrante","line":"Tutta la tua stazione meteo su un orologio di luce: 24 ore di sole, luna, calore, vento e pioggia."}},"texts":{"solar":{"sky_clear":"Cielo sereno","sky_light_cloud":"Poco nuvoloso","sky_cloudy":"Nuvoloso","sky_overcast":"Molto coperto","sky_low_sun":"Sole basso","sky_twilight":"Crepuscolo","sky_night":"Sole tramontato","sky_unknown":"Giorno","detail_day":"{clarity}% del sole possibile ora","detail_low_sun":"Solo {elevation}° sopra l'orizzonte","detail_night":"Alba alle {sunrise}","detail_unknown":"Tramonto alle {sunset}","chart_max":"Max a cielo sereno","chart_measured":"{radiation} W/m² misurati","chart_possible":"{possible} possibili","horizon_now":"{radiation} W/m²","horizon_max":"su {possible} possibili","field_sunrise":"Alba","field_sunset":"Tramonto","field_dawn":"Aurora","field_noon":"Mezzodì solare","field_dusk":"Crepuscolo","field_daylight":"Ore di luce","field_azimuth":"Direzione sole","field_elevation":"Altezza sole","field_moonrise":"Sorge la luna","field_moonset":"Tramonta la luna","field_moon_phase":"Luna","points":"N,NE,E,SE,S,SO,O,NO","moon_new":"Luna nuova","moon_waxing_crescent":"Falce crescente","moon_first_quarter":"Primo quarto","moon_waxing_gibbous":"Gibbosa crescente","moon_full":"Luna piena","moon_waning_gibbous":"Gibbosa calante","moon_last_quarter":"Ultimo quarto","moon_waning_crescent":"Falce calante","light_label":"Luce","light_value":"{lux} lx, {light_state}","light_dark":"buio","light_twilight":"crepuscolo","light_dull":"luce debole","light_bright":"luce intensa","light_direct":"sole diretto","mark_dusk":"Crepuscolo","mark_office":"Ufficio","mark_overcast":"Coperto","mark_sun":"Pieno sole","uv_label":"UV","uv_low":"Basso","uv_moderate":"Moderato","uv_high":"Alto","uv_very_high":"Molto alto","uv_extreme":"Estremo","uv_low_msg":"Nessuna protezione necessaria","uv_moderate_msg":"Protezione necessaria: cappello e SPF 30","uv_high_msg":"Protezione necessaria: ombra nelle ore centrali","uv_very_high_msg":"Protezione extra: evita il sole nelle ore centrali","uv_extreme_msg":"Protezione extra: evita di esporti al sole","uv_alert_title":"UV {uv}, {uv_level}","uv_low_alert":"Nessuna protezione","uv_moderate_alert":"Cappello e SPF 30","uv_high_alert":"Ombra nelle ore centrali","uv_very_high_alert":"Evita le ore centrali","uv_extreme_alert":"Non esporti al sole","no_sensor":"Scegli almeno un sensore nelle impostazioni della card"},"lunar":{"moon_new":"Luna nuova","moon_waxing_crescent":"Falce crescente","moon_first_quarter":"Primo quarto","moon_waxing_gibbous":"Gibbosa crescente","moon_full":"Luna piena","moon_waning_gibbous":"Gibbosa calante","moon_last_quarter":"Ultimo quarto","moon_waning_crescent":"Falce calante","detail_up":"Visibile fino alle {moonset}","detail_down":"Sorge alle {moonrise}","detail_always_up":"Sopra l'orizzonte tutto il giorno","detail_always_down":"Sotto l'orizzonte tutto il giorno","lit":"illuminata","field_moonrise":"Sorge","field_moonset":"Tramonta","field_dark":"Cielo buio","field_highest":"Più alta","field_elevation":"Altezza luna","field_azimuth":"Direzione luna","field_distance":"Distanza","field_age":"Età della luna","field_new":"Luna nuova","field_full":"Luna piena","field_sunset":"Tramonto","field_sunrise":"Alba","field_clouds":"Nuvole","dark_none":"Assente","age_days":"{days} giorni","month_tonight":"Stasera","month_new":"Luna nuova {date}","month_full":"Luna piena {date}","month_back":"Indietro","month_forward":"Avanti","bar_days":"{in}, {date}","bar_today":"Oggi alle {start}","bar_evening":"Stasera alle {start}","bar_tonight":"Stanotte alle {start}","bar_all_day":"Oggi, {time}","bar_soon":"Tra {minutes} min","bar_now":"Adesso, fino alle {end}","bar_preview":"Anteprima","wiki_link":"Wikipedia: {page}","cloud_note":"Nuvole {clouds}%, forse non si vede","ev_lunar_total":"Eclissi totale di luna","ev_lunar_partial":"Eclissi parziale di luna","ev_solar":"Eclissi di sole","ev_super":"Superluna","ev_blue":"Luna blu","ev_black":"Luna nera","ev_harvest":"Luna del raccolto","ev_shine":"Luce cinerea","ev_meteor":"{shower}","ev_pair":"{planet1} e {planet2}","ev_occ":"La luna copre {planet}","ev_aurora":"Aurora boreale","ev_aurora_south":"Aurora australe","ev_iss":"Stazione spaziale","ev_season_spring":"Equinozio di primavera","ev_season_summer":"Solstizio d'estate","ev_season_autumn":"Equinozio d'autunno","ev_season_winter":"Solstizio d'inverno","lunar_blood":"Luna di sangue","lunar_before":"Inizia alle {start}","lunar_in":"L'ombra avanza","lunar_total":"Totale fino alle {total_end}","lunar_out":"L'ombra si ritira","lunar_after":"Finisce alle {end}","solar_before":"Inizia alle {start}","solar_during":"Sole coperto al {covered}%","solar_after":"Finisce alle {end}","super_a":"{percent}% più larga della più piccola","super_b":"Sorge alle {moonrise}","blue_a":"Seconda luna piena del mese","blue_b":"Sorge alle {moonrise}","black_a1":"La luna nel suo giro","black_a2":"Il lato illuminato è dall'altra parte","black_b":"Buio dalle {start} alle {end}","harvest_a":"{day}: sorge alle {rise}","harvest_b":"Sorge alle {moonrise}","shine_a":"La luce della Terra sul lato buio","shine_evening":"Guarda a {direction} dopo il tramonto","shine_morning":"Guarda a {direction} prima dell'alba","meteor_a":"Meglio dalle {start} alle {end}","meteor_b":"Fino a {rate} all'ora, luna al {moon_lit}%","pair_a":"A {separation}° di distanza","pair_evening":"Guarda a {direction} dalle {start}","pair_morning":"Guarda a {direction} fino alle {end}","occ_before":"Sparisce alle {start}","occ_hidden":"Nascosto per {minutes} minuti","occ_after":"Torna alle {end}","aurora_a":"Attività {level}, qui serve {needed}","aurora_b":"Guarda a {direction}, lontano dalle luci","iss_a":"{minutes} minuti, fino a {height}° di altezza","iss_ground":"Passa da {from} a {to}","iss_orbit":"A circa 420 km, a 27.600 km/h","season_a":"Percorso del sole su {name}","season_equal":"Giorno e notte quasi uguali","season_longest":"Il giorno più lungo dell'anno","season_shortest":"Il giorno più corto dell'anno","label_sun":"Sole","label_earth":"Terra","label_moon":"Luna","label_sunset":"Tramonto","label_needed":"Serve qui","label_dashed":"Cerchio tratteggiato:","label_moon_size":"luna piena","label_highest":"{height}° al massimo","label_rises":"Sorge","label_top":"Più alta","label_fades":"Svanisce","planet_venus":"Venere","planet_mars":"Marte","planet_jupiter":"Giove","planet_saturn":"Saturno","shower_quadrantids":"Quadrantidi","shower_lyrids":"Liridi","shower_eta_aquariids":"Eta Aquaridi","shower_perseids":"Perseidi","shower_orionids":"Orionidi","shower_leonids":"Leonidi","shower_geminids":"Geminidi","dir_n":"nord","dir_ne":"nord-est","dir_e":"est","dir_se":"sud-est","dir_s":"sud","dir_sw":"sud-ovest","dir_w":"ovest","dir_nw":"nord-ovest","points":"N,NE,E,SE,S,SO,O,NO"},"temperature":{"much_warmer":"Oggi molto più caldo","warmer":"Oggi più caldo","same":"Come ieri","colder":"Oggi più freddo","much_colder":"Oggi molto più freddo","damper":"Oggi più umido","drier":"Oggi più secco","level_freezing":"Sotto zero","level_cold":"Freddo","level_chilly":"Fresco","level_mild":"Mite","level_warm":"Caldo","level_hot":"Molto caldo","detail_more":"{diff} in più di ieri a quest'ora","detail_less":"{diff} in meno di ieri a quest'ora","detail_same":"Uguale a ieri a quest'ora","detail_none":"Ancora nessun valore di ieri","note_air":"aria","note_humidity":"umidità {humidity}","note_max":"massima {max}","feels_like":"Percepita","feels_deadly_cold":"Freddo pericoloso","feels_very_cold":"Molto freddo","feels_cold":"Freddo","feels_chilly":"Freddino","feels_cool":"Fresco","feels_good":"Piacevole","feels_warm":"Tiepido","feels_hot":"Caldo","feels_very_hot":"Molto caldo","feels_deadly_hot":"Caldo pericoloso","sun_adds":"il sole aggiunge {n}","sky_takes":"il cielo sereno toglie {n}","wind_takes":"il vento toglie {n}","damp_adds":"l'umidità aggiunge {n}","dry_takes":"l'aria secca toglie {n}","why_none":"Più o meno come l'aria","why_colder":"{n} più freddo dell'aria","why_warmer":"{n} più caldo dell'aria","why_station":"Calcolata dalla tua stazione","step_air":"Aria","step_sun":"Sole","step_sky":"Cielo notturno","step_humidity":"Umidità","step_wind":"Vento","day_0":"Oggi","day_1":"Ieri","day_2":"{weekday}","last_0":"Ultime 24 h","last_1":"24 h prima","last_2":"48 h prima","humidity":"Umidità {humidity}","dew":"punto di rugiada {dew}","field_min":"Minima oggi","field_max":"Massima oggi","field_average":"Media oggi","field_dew":"Punto di rugiada","field_humidity":"Umidità","field_yesterday":"Ieri a quest'ora","field_before":"{weekday} a quest'ora","field_shade":"Percepita all'ombra","field_sun":"Percepita al sole","field_feels_max":"Percepita massima","field_feels_min":"Percepita minima","field_globe":"Globo nero","field_wbgt":"WBGT","field_radiant":"Calore radiante","field_station":"Per la stazione","field_wind":"Vento","now":"Ora","alert_title":"Stress da caldo","alert_msg":"Bevi, rallenta. {shade} all'ombra.","alert_title_cold":"Freddo pungente","alert_msg_cold":"Copri mani e viso.","alert_title_frost":"Rischio gelo","alert_msg_frost":"{temperature} adesso. Copri le piante.","no_sensor":"Scegli un sensore di temperatura nelle impostazioni della card."},"wind":{"force_0":"Calma","force_1":"Bava di vento","force_2":"Brezza leggera","force_3":"Brezza tesa","force_4":"Vento moderato","force_5":"Vento teso","force_6":"Vento fresco","force_7":"Vento forte","force_8":"Burrasca","force_9":"Burrasca forte","force_10":"Tempesta","force_11":"Tempesta violenta","force_12":"Uragano","detail":"{name} da {from}","detail_up":"{name} da {from}, in aumento","detail_down":"{name} da {from}, in calo","detail_calm":"Ultimamente soprattutto da {main}","detail_none":"Nessuna direzione al momento","gusts":"raffiche {gust}","n":"nord","ne":"nord-est","e":"est","se":"sud-est","s":"sud","sw":"sud-ovest","w":"ovest","nw":"nord-ovest","field_speed":"Vento","field_gust":"Raffiche","field_max":"Massima oggi","field_average":"Media, {time}","field_direction":"Direzione","field_main":"Soprattutto da","field_force":"Beaufort","field_name":"Nome del vento","letters":"N E S O","now":"Ora","pressure":"Pressione","soon":"Di solito annuncia","soon_storm":"Una tempesta","soon_more":"Più vento","soon_less":"Tempo più calmo","soon_same":"Nessun cambio","alert_title":"Raffiche forti","alert_msg":"{gust} adesso. Fissa ciò che può volare.","alert_title_storm":"Raffiche di burrasca","alert_msg_storm":"{gust} adesso. Stai lontano dagli alberi.","alert_title_drop":"Vento in arrivo","alert_msg_drop":"Pressione scesa di {change} in 3 ore.","no_sensor":"Scegli un sensore di velocità del vento nelle impostazioni della card."},"rain":{"rain_drizzle":"Pioviggine","rain_light":"Pioggia debole","rain_moderate":"Pioggia moderata","rain_heavy":"Pioggia forte","rain_very_heavy":"Pioggia molto forte","rain_burst":"Nubifragio","rain_stopped":"Pioggia finita","dry_for":"Asciutto da {time}","dry_unknown":"Niente pioggia","detail_since":"Piove dalle {start}","detail_today":"{today} finora oggi","detail_hour":"{hour} nell'ultima ora","detail_stopped":"Alle {end}, dopo {event}","detail_last":"Ultima pioggia il {date}, {end}","detail_last_today":"Ultima pioggia alle {end}","detail_last_day":"Ultima pioggia il {date}","detail_none":"Nessuna misura recente","now_peak":"picco {peak} alle {peak_time}","now_today":"oggi","field_rate":"Intensità","field_hour":"Ultima ora","field_today":"Oggi","field_h24":"24 ore","field_event":"Questo evento","field_last_event":"Ultimo evento","field_week":"Settimana","field_month":"{month}","field_year":"{year}","field_total":"Totale","field_peak":"Picco","short_days":"{days} g {hours} h","short_hours":"{hours} h","days_title":"Ultimi 30 giorni","days_wet":"pioggia in {days} giorni","axis_now":"Ora","axis_today":"Oggi","alert_title":"{rate}, {level}","alert_heavy":"intensa","alert_heavy_msg":"Strade scivolose","alert_very_heavy":"molto intensa","alert_very_heavy_msg":"Acqua sulle strade","alert_burst":"estrema","alert_burst_msg":"Rischio allagamenti","no_sensor":"Scegli il sensore dell'intensità o della pioggia di oggi nelle impostazioni della card"},"lightning":{"storm_close":"Temporale vicinissimo","storm_coming":"Temporale in arrivo","storm_leaving":"Il temporale si allontana","storm_area":"Temporale in zona","storm_over":"Temporale finito","quiet":"Nessun fulmine","offline":"Nessun dato","detail_count":"{last30} in 30 minuti","detail_thunder":"Tuono dopo {thunder}","detail_far":"Tuono troppo lontano","detail_last_today":"Ultimo fulmine alle {last}","detail_last":"Ultimo temporale il {date}","detail_none":"Nessuna misura finora","detail_offline":"Il sensore non risponde","now_ago":"{min} min fa","now_just":"adesso","now_storm":"in questo temporale","now_today":"oggi","now_quiet":"senza temporali","strikes_one":"{n} fulmine","strikes_many":"{n} fulmini","chart_90":"Ultima ora e mezza","chart_hours":"Ultime {hours} ore","chart_days":"Giorni di temporale: {days}","drift_in":"Verso di te, {speed}","drift_out":"Si allontana, {speed}","period_30":"Ultimi 30 giorni","period_90":"Ultimi 3 mesi","period_365":"Ultimi 12 mesi","axis_60":"1 ora fa","axis_30":"30 min","axis_now":"Ora","axis_today":"Oggi","field_last30":"Ultimi 30 min","field_today":"Fulmini oggi","field_closest":"Più vicino oggi","field_thunder":"Tuono","field_speed":"Velocità","field_arrival":"Qui verso le","field_last":"Ultimo fulmine","field_year":"{period}","field_days":"Giorni di temporale","field_peak_day":"Giorno peggiore","field_year_closest":"Più vicino","thunder_far":"Troppo lontano","alert_far":"Tienilo d'occhio","alert_near":"Preparati a rientrare","alert_close":"Resta al chiuso","alert_clear":"Via libera","alert_arrival":"Qui verso le {arrival}","alert_wait":"Via libera tra {wait} min","alert_clear_msg":"30 min senza fulmini vicini","line_quiet":"{days} dall'ultimo temporale","no_sensor":"Scegli il sensore dei fulmini e quello della distanza nelle impostazioni della card"},"plant":{"alert_names":"Serve acqua: {plants}","alert_count":"{count} piante hanno bisogno d'acqua","alert_dry":"È ora di annaffiare","alert_urgent":"Annaffia subito","wet_names":"Troppa acqua: {plants}","wet_count":"{count} piante hanno troppa acqua","wet_message":"Lascia asciugare","all_happy":"Tutte felici","all_fine":"Tutto bene","thirsty_one":"1 pianta ha sete","thirsty_many":"{count} piante hanno sete","thirsty_all":"Hanno tutte sete","soaked_one":"1 pianta ha troppa acqua","soaked_many":"{count} piante hanno troppa acqua","detail_many":"La più asciutta: {driest}, {value}","detail_wet":"La più bagnata: {wettest}, {value}","detail_one":"Umidità del terreno {value}","detail_none":"Nessun valore dai sensori","state_withered":"Quasi secca","state_wilting":"Ha sete","state_okay":"Se la cava","state_good":"Sta bene","state_thriving":"In gran forma","state_soaked":"Troppa acqua","state_unknown":"Non risponde","watered_on":"Annaffiata {when}","watered_now":"Adesso","watered_unknown":"Nessuna data","no_plants":"Aggiungi la prima pianta nelle impostazioni della card"},"forecast":{"next":"Prossimi giorni","back":"Torna ad adesso","wait":"In attesa delle previsioni","none":"Nessuna previsione da questo servizio","no_sensor":"Scegli il tuo servizio meteo nelle impostazioni di questa card.","today":"oggi","tomorrow":"domani","tonight":"stanotte","on":"{day}","sun_hours":"{n} h","up_to":"Domani fino a {v}","rain_from":"Pioggia dalle {time}","rain_until":"Pioggia fino alle {time}","rain_day":"Pioggia {when}","snow_from":"Neve dalle {time}","snow_until":"Neve fino alle {time}","snow_day":"Neve {when}","dry":"Niente pioggia {when}","dry_days":"Niente pioggia per {n} giorni","dry_until":"Almeno fino a {day}","rain_total":"{v} in {n} giorni","rain_most":"soprattutto {when}","rain_chance":"Probabilità {v}","much_warmer":"Domani molto più caldo","warmer":"Domani più caldo","same":"Domani più o meno uguale","colder":"Domani più freddo","much_colder":"Domani molto più freddo","diff_more":"{diff} in più di oggi","diff_less":"{diff} in meno di oggi","diff_same":"Stessa massima di oggi","warmest":"più caldo {when}","coldest":"più freddo {when}","line_temperature":"Domani {high} / {low}","all_more":"Domani {diff} in più","all_less":"Domani {diff} in meno","all_same":"Domani più o meno come oggi","wind_storm":"Burrasca {when}","wind_strong":"Vento forte {when}","wind_most":"Più vento {when}","wind_calm":"Giorni tranquilli","gusts":"Raffiche fino a {v}","winds":"Vento fino a {v}","sun_day":"Sole {when}","sun_some":"Un po' di sole {when}","sun_none":"Nuvoloso per {n} giorni","sun_most":"Più sole {when}","sun_no":"Niente sole {when}","line_sun":"Domani {v} di sole","uv_up":"UV fino a {v}","night_clear":"Stanotte cielo sereno","night_some":"Stanotte qualche nuvola","night_cloudy":"Stanotte nuvoloso","night_best":"Notte migliore: {day}","night_first":"La più serena di {n} notti","nights":"Le prossime {n} notti","storm_day":"Possibili temporali {when}","storm_time":"Tra le {from} e le {to}","storm_none":"Nessun temporale in vista","storm_days":"Per i prossimi {n} giorni","frost_day":"Gelo {when}","frost_maybe":"Possibile gelo {when}","frost_low":"Fino a {v}","water_none":"Non serve annaffiare","water_rain":"{v} di pioggia {when}","line_water":"{v} {when}, non annaffiare","field_high":"Massima","field_low":"Minima","field_rain":"Pioggia","field_chance":"Probabilità","field_wind":"Vento","field_gust":"Raffiche","field_dir":"Vento da","field_sun":"Sole","field_uv":"UV","field_cloud":"Nuvole","field_sunrise":"Alba","field_sunset":"Tramonto","field_long":"Ore di luce","field_moonrise":"La luna sorge","field_moonset":"La luna tramonta","field_lit":"Luna illuminata","field_clear":"Cielo sereno","field_dark":"Buio dalle","field_light":"Buio fino alle"},"dashboard":{"same":"Come ieri a quest'ora","warmer":"{n} in più di ieri","colder":"{n} in meno di ieri","warmer_by":"{n} in più","colder_by":"{n} in meno","than_yesterday":"rispetto a ieri a quest'ora","today_span":"Oggi da {min} a {max}","tip_at":"{temperature} alle {time}","tip_felt":"Percepita {temperature}","tip_yesterday":"Ieri {temperature}","tip_forecast":"Previsione","own_station":"Stazione","rain_none":"Oggi niente pioggia","rain_now":"Piove, {rate}","rain_right":"Pioggia ora","rate_now":"{rate} in questo momento","rain_total":"{n} di pioggia","rain_week":"{n} questa settimana","rain_week_long":"Pioggia della settimana","rain_month":"{month}: {n}","away":"A {distance} da qui","strikes_one":"{n} fulmine oggi","strikes_many":"{n} fulmini oggi","sun_sets":"Tramonta alle {time}","sun_uv":"UV {uv}, tramonta alle {time}","moon_lit":"Illuminata al {n}%","lit_rises":"Al {n}%, sorge alle {time}","lit_sets":"Al {n}%, tramonta alle {time}","today":"oggi","tomorrow":"domani","today_at":"oggi alle {time}","tomorrow_at":"domani alle {time}","now_until":"adesso, fino alle {time}","in_days":"tra {n} giorni","visible":"Visibile adesso","rises_at":"Sorge alle {time}","gone":"Passata","high":"Alta {height}°","where":"A {direction}, {height}° di altezza","look":"Guarda a {direction}, {height}° di altezza","starts":"Inizio","copper":"Tutta color rame","light_back":"Torna la luce","over":"Fine","sets":"Tramonta","from":"Dalle","until":"Fino alle","best_from":"Meglio dalle","calm":"Calma","storm":"Tempesta","no_glasses":"Si guarda a occhio nudo","glasses":"Solo con occhiali da eclissi","lie_back":"Sdraiati e guarda in alto, senza telescopio","moon_wide":"La luna piena è larga 0,5°","binoculars":"Con un binocolo li vedi insieme","note_shadow":"Linea tratteggiata: l'ombra della Terra","note_smallest":"Linea tratteggiata: la luna piena più piccola","an_hour":"meteore all'ora","of_nine":"su 9","above":"di altezza","no_sensor":"Scegli i tuoi sensori nelle impostazioni della card."}},"editor":{"all":{"name":"Titolo (vuoto = nessun titolo)","show_header":"Mostra titolo e ora","language":"Lingua","units":"Unità","auto":"Come Home Assistant","look":"Aspetto","layout":"Disposizione","fields":"Valori","motion":"Movimento","full":"Completo","calm":"Calmo, per tablet a muro","still":"Nessuno","plain":"Colori del tema","alert":"Mostra una barra di avviso in alto","alert_color":"Colore della barra","level":"Segui il livello","red":"Sempre rosso","_sensors":"Sensori","_look":"Aspetto","_show":"Cosa mostrare","_alert":"Barra di avviso","_default":"Predefinito","latitude":"Latitudine","longitude":"Longitudine","time_zone":"Fuso orario","_loc":"Posizione (vuoto = posizione di Home Assistant)","horizon":"Orizzonte","wind_entity":"Velocità del vento","lines":"Linee","stripes":"Strisce","_t_values":"Nomi dei valori","_t_alert":"Testi avviso","_forecast":"Previsioni","weather_entity":"Servizio meteo","forecast":"Ultima riga su domani. Un tocco gira la card.","forecast_days":"Giorni da mostrare"},"solar":{"radiation_entity":"Sensore radiazione solare (W/m²)","lux_entity":"Sensore lux","uv_entity":"Sensore indice UV","chart":"Grafico principale","light_style":"Stile luce","uv_style":"Stile UV","light_hide_below":"Nascondi luce sotto (lx)","uv_hide_below":"Nascondi UV sotto","accent_color":"Colore principale","_sky":"Testi cielo e grafico","_light":"Testi luce","_uv":"Testi e messaggi UV","clarity":"Misurato e cielo sereno","arc":"Arco del sole","none":"Nascosto","segment_colors":"Colori segmenti","zones":"Un colore per zona","accent":"Sfumature del colore principale","bar":"Barra","segments":"Segmenti","sky":"Striscia cielo","rays":"Raggi di sole","uv_alert":"Mostra una barra di avviso in alto","uv_alert_from":"Mostra da indice UV","uv_alert_color":"Colore della barra","uv_alert_pulse":"Icona di avviso pulsante","uv_alert_hide_row":"Nascondi la riga UV quando c'è la barra","level":"Segui il livello UV","_al":"Avviso UV","_alert":"Testi avviso UV","text":"Solo testo","pill":"Numero e messaggio","scale":"Scala a colori","horizon_style":"Aspetto orizzonte","horizon_fields":"Valori sotto l'orizzonte","moon":"Mostra la luna","scene":"Colori del cielo","plain":"Semplice, colori del tema","_hor":"Orizzonte","_horizon":"Testi orizzonte e luna"},"lunar":{"_moon":"Luna e mese","horizon":"Mostra l'orizzonte lunare","month":"Mostra le fasi lunari","month_style":"Stile delle fasi lunari","strip":"Stile 1: tutto il mese","week":"Stile 2: lune grandi, una settimana alla volta","phases":"Stile 3: solo le fasi principali","fields":"Valori sotto l'orizzonte","_ev":"Eventi del cielo","event_bar":"Barra con il conto alla rovescia","wiki":"Link a Wikipedia in basso","event_days":"Annuncia gli eventi quanti giorni prima","diagram_days":"Apri il diagramma quanti giorni prima","event_view":"Dove va la scena dell'evento","replace":"Al posto dell'orizzonte","stack":"Sopra l'orizzonte","event_color":"Colore della barra","event":"Ogni evento ha il suo","calm":"Calmo: completo per 20 secondi, poi lento","still":"Fermo","preview_event":"Anteprima di un evento (da spegnere dopo)","none":"Spenta","_pick":"Cosa mostrare per ogni evento","both":"Entrambi: diagramma, poi effetto","diagram":"Solo diagramma","effect":"Solo effetto","off":"Mai","lunar":"Eclissi di luna","solar":"Eclissi di sole","super":"Superluna","blue":"Luna blu","black":"Luna nera","harvest":"Luna del raccolto","shine":"Luce cinerea","meteor":"Stelle cadenti","pair":"Pianeti vicini","occ":"La luna copre un pianeta","aurora":"Aurora boreale","iss":"Stazione spaziale","season":"Equinozi e solstizi","field_icons":"Icone accanto ai valori","_icons":"Icone","_live":"Dati in tempo reale (facoltativi)","clouds":"Disegna le nuvole previste","iss_entity":"Sensore passaggi stazione spaziale","aurora_entity":"Sensore aurora boreale","aurora_from":"Aurora boreale da (0 = automatico)","_t_moon":"Testi luna e mese","_t_events":"Nomi degli eventi e testi della barra","_t_scenes":"Testi delle scene","_t_words":"Etichette, pianeti e direzioni"},"temperature":{"temp_entity":"Temperatura","humidity_entity":"Umidità","globe_entity":"Temperatura del globo nero (BGT)","feels_entity":"Percepita della stazione (facoltativa)","wbgt_entity":"WBGT (facoltativo)","globe_size":"Diametro del globo (mm)","feels":"Percepita","feels_sun":"Al sole, con il globo nero","feels_shade":"All'ombra","feels_station":"Come dice la stazione","feels_none":"Nascosta","steps":"Mostra come si arriva al valore: sole, umidità, vento","ridges":"Crinali","layout":"Grafico","both":"Temperatura e umidità","temperature":"Solo temperatura","humidity":"Solo umidità","none":"Nessun grafico","window":"Confronta","window_day":"Da mezzanotte a mezzanotte","window_rolling":"Le ultime 24 ore","units_C":"Celsius","units_F":"Fahrenheit","days":"I tre giorni, con minima e massima","field_before":"Due giorni fa a quest'ora","heat_from":"Caldo da (°C, percepiti)","cold_from":"Freddo da (°C, percepiti)","frost":"Avvisa anche per il gelo","frost_from":"Gelo da (°C, aria)","_feels":"Percepita","_t_words":"Testi del titolo","_t_feels":"Testi della percepita"},"wind":{"gust_entity":"Raffiche","max_entity":"Raffica più forte di oggi (facoltativa)","direction_entity":"Direzione","pressure_entity":"Pressione (facoltativa)","sky":"Cielo","both":"Rosa e grafico","chart":"Solo grafico","layout_rose":"Solo rosa","rose":"Rosa dei venti","petals":"Petali: quante volte è arrivato da ogni lato","trail":"Scia: come è girato, ora per ora","window":"Periodo","window_12":"12 ore","window_24":"24 ore","window_48":"2 giorni","window_168":"7 giorni","units_bft":"Beaufort","units_km/h":"km/h","units_m/s":"m/s","units_mph":"mph","units_kn":"Nodi","field_average":"Media","alert_from":"Mostra da raffiche di (km/h)","drop_from":"O quando la pressione scende di (hPa in 3 ore)","_t_wind":"Testi vento"},"rain":{"mm":"Millimetri","in":"Pollici","rate_entity":"Intensità della pioggia","state_entity":"Sta piovendo (on/off)","hourly_entity":"Ultima ora","daily_entity":"Oggi","h24_entity":"Ultime 24 ore","event_entity":"Evento di pioggia","weekly_entity":"Settimana","monthly_entity":"Mese","yearly_entity":"Anno","total_entity":"Totale","layers":"Strati","both":"Orizzonte sugli strati","rain_style":"Aspetto della pioggia","drip":"Colature","drops":"Gocce","dots":"Puntini","reflection":"Terreno bagnato che riflette","window":"Ore nel grafico","rows":"Strati, dall'alto in basso","days":"Ultimi 30 giorni","totals":"Settimana, mese e anno","alert_from":"Mostra da (mm/h)","level":"Segui l'intensità","_t_rain":"Testi pioggia","w_auto":"Segui la pioggia","w_3":"3 ore","w_12":"12 ore","w_24":"24 ore","w_72":"3 giorni","w_192":"8 giorni"},"lightning":{"km":"Chilometri","mi":"Miglia","strikes_entity":"Numero di fulmini","distance_entity":"Distanza dell'ultimo fulmine","time_entity":"Ora dell'ultimo fulmine (facoltativa)","soft":"Morbido","flat":"Piatto","line":"Linea","both":"Orizzonte e fulmini appesi","horizon":"Solo orizzonte","bolts":"Solo fulmini appesi","light":"Luce","sun":"Segui il sole","day":"Sempre giorno","sunset":"Sempre tramonto","night":"Sempre notte","quiet":"Quando non c'è temporale","card":"Card intera, con gli ultimi mesi","row":"Una riga","hidden":"Nascondi la card","fields":"Valori durante il temporale","quiet_fields":"Valori nei giorni tranquilli","alert":"Mostra una barra in alto","alert_from":"Mostrala","any":"A ogni temporale","near":"Da 20 km","close":"Da 10 km","_alert":"Barra in alto","_t_storm":"Testi temporale","_t_alert":"Testi barra","f_year":"Fulmini, ultimi 12 mesi","f_year_closest":"Più vicino, ultimi 12 mesi"},"plant":{"show_header":"Mostra il titolo e il riassunto","_plants":"Piante","_add":"Aggiungi una pianta: scegli il suo sensore di umidità","_full":"In una card c'è posto per {n} piante. Per averne altre, aggiungi un'altra card.","_up":"Sposta su","_down":"Sposta giù","_remove":"Rimuovi","entity":"Sensore di umidità","plant_name":"Nome","plant":"Pianta o fiore","place":"Dove si trova","mount":"Come sta","color":"Colore di fiori o frutti","pot_color":"Colore del vaso","message":"Messaggio quando è asciutta (vuoto = messaggio della card)","dry_below":"Asciutta sotto (%)","thriving_above":"In gran forma sopra (%)","too_wet_above":"Troppa acqua sopra (%)","_limits":"Limiti di umidità","_own":"Limiti di umidità propri","_alert":"Banner","_t_alert":"Testi del banner","_t_title":"Testi del riassunto","_t_state":"Una pianta da sola","_t_watered":"Testi dell'ultima annaffiatura","_watered":"Ultima annaffiatura","_auto_kind":"Dal nome","look":"Sfondo","scene":"Cielo, giorno e notte","plain":"Nessuno, colori del tema","ground":"Terreno","g_auto":"Terra all'aperto, mensola se sono tutte in vaso","g_soil":"Terra","g_shelf":"Mensola","percent":"Percentuale","below":"Sotto la pianta","above":"Sopra la pianta","none":"Nascosta","states":"Come cambiano le piante","s_5":"5 stati","s_3":"3 stati","s_smooth":"Gradualmente, a ogni punto","full":"Brezza leggera","alert":"Mostra un banner quando una pianta è asciutta","alert_message":"Il tuo messaggio (vuoto = predefinito)","alert_color":"Colore del banner","level":"Per urgenza: giallo, poi rosso","alert_wet":"Mostra un banner quando una pianta ha troppa acqua","alert_wet_message":"Il tuo messaggio quando ha troppa acqua (vuoto = predefinito)","alert_wet_color":"Colore del banner quando ha troppa acqua","watered":"Stile","watering_rise":"Vale come annaffiatura quando l'umidità sale di (punti)","w_both":"Giorni e data","w_ago":"Giorni","w_date":"Data","w_weekday":"Giorno della settimana e data","w_date_time":"Data e ora","w_calendar":"Foglio di calendario","w_none":"Nascosta","k_leafy":"Pianta verde","k_monstera":"Monstera","k_fern":"Felce","k_snake":"Sansevieria","k_herb":"Basilico ed erbe","k_tomato":"Pomodoro","k_cactus":"Cactus","k_bonsai":"Bonsai","k_tulip":"Tulipano","k_daisy":"Margherita","k_sunflower":"Girasole","k_lavender":"Lavanda","k_rose":"Rosa","k_orchid":"Orchidea","k_pothos":"Pothos","k_ivy":"Edera","k_pearls":"Collana di perle","k_hearts":"Collana di cuori","k_spider":"Falangio","k_tradescantia":"Tradescantia","k_petunia":"Petunia","k_fuchsia":"Fucsia","k_ponytail":"Mangiafumo","k_dracaena":"Dracena","k_weeping":"Ficus piangente","k_bleeding":"Cuor di Maria","p_ground":"In terra","p_pot":"Vaso di terracotta","p_ceramic":"Vaso di ceramica","p_glass":"Vaso di vetro","p_box":"Cassetta di legno","p_tall":"Vaso alto","m_none":"In piedi","m_cords":"Appesa con le corde","m_shelf":"Su una mensola a muro","m_stand":"Su uno sgabello","c_red":"Rosso","c_orange":"Arancione","c_yellow":"Giallo","c_pink":"Rosa","c_purple":"Viola","c_blue":"Blu","c_white":"Bianco","c_terracotta":"Terracotta","c_cream":"Crema","c_indigo":"Indaco","c_sage":"Salvia","c_black":"Nero","c_custom":"Un altro colore","_pick":"Scegli il colore"},"forecast":{"landscape":"Paesaggio","rows":"Righe","focus":"Di cosa parla","focus_all":"Tutto","focus_temperature":"Temperatura","focus_wind":"Vento","focus_rain":"Pioggia","focus_sun":"Sole","focus_moon":"Luna e notti serene","focus_lightning":"Temporali","focus_plants":"Piante: pioggia e gelo","days":"Giorni da mostrare","hours":"Mostra le ore del giorno scelto","_units":"Unità","units":"Temperatura","units_C":"Celsius","units_F":"Fahrenheit","wind_units":"Vento","bft":"Beaufort","kn":"Nodi","rain_units":"Pioggia","mm":"Millimetri","in":"Pollici","_t_words":"Parole brevi","_t_rain":"Testi per pioggia e neve","_t_temperature":"Testi per la temperatura","_t_wind":"Testi per il vento","_t_sun":"Testi per il sole","_t_moon":"Testi per le notti","_t_lightning":"Testi per i temporali","_t_plants":"Testi per le piante"},"dashboard":{"show_header":"Mostra luogo e ora","moon":"Luna","moon_small":"Piccola","moon_big":"Grande","moon_giant":"Gigante, con le fasi del mese","events":"Eventi del cielo","events_full":"Prendono tutta la scena","events_join":"Si aggiungono, al loro posto nel cielo","events_line":"Solo una riga di testo","wind":"Vento","wind_lines":"Linee","wind_stream":"Corrente sulle colline","wind_trees":"Alberi che si piegano","wind_rose":"Grande rosa dei venti","feels_like":"Percepita","feels_like_globe":"Globo nero","feels_like_layer":"Strato sulle colline","feels_like_person":"Una persona vestita per il tempo che fa","feels_like_steps":"Gradini: sole, vento, umidità","view":"Vista","view_front":"Di fronte","view_tilt":"Inclinata, in 3D","parts":"Parti","parts_moon":"Luna ed eventi del cielo","parts_forecast":"Previsioni","feels_source":"Come si calcola","wind_units":"Unità del vento","wind_units_bft":"Beaufort","wind_units_kn":"Nodi","height":"Altezza in pixel (auto = riempie lo schermo)","preview_event_none":"Spenta","preview_event_meteor":"Meteore","preview_event_pair":"Due pianeti vicini","_sky":"Cielo e previsioni","_t_weather":"Testi del meteo","_t_sky":"Testi di sole e luna","_t_events":"Testi degli eventi del cielo"}}},
};

/* The words of all cards. WORDS comes from translations/, one file per language, English first: the build writes it in front of this, and BUNDLE, the name
   and the version. What a language does not have yet shows in English. */

/* The choices for the option `language`, and what each language calls itself */
const LANGUAGES = ["auto", ...Object.keys(WORDS)];
const languageName = (code) => WORDS[code].language;

/* The language that comes closest to a wish: "it-CH" gets Italian, but "zh-Hant" gets no simplified Chinese. Without one, English. */
const languageOf = (() => {
  const known = new Map(), full = (code) => { try { return new Intl.Locale(code).maximize(); } catch { return {}; } };
  const find = (wish) => {
    const w = full(wish), near = LANGUAGES.slice(1).filter((code) => { const l = full(code); return l.language === w.language && l.script === w.script; });
    return near.find((code) => code.toLowerCase() === String(wish).toLowerCase()) || near.find((code) => full(code).region === w.region) || near.find((code) => !code.includes("-")) || near[0] || "en";
  };
  return (wish) => { if (!known.has(wish)) known.set(wish, find(wish)); return known.get(wish); };
})();

/* How dates and hours are written: English (GB) keeps its own way, unless the card speaks another language */
const localeOf = (hass, lang) => { const l = (hass.locale || {}).language || hass.language || ""; return l.split("-")[0] === lang.split("-")[0] && languageOf(l) === lang ? l : lang; };

/* The texts of a card, the words of its settings (all settings share the words under `all`), and its name with one line about it, in every language */
const FAMILY = "Elements";
function wordsOf(card) {
  const { texts, editor, cards = {} } = WORDS.en, TEXTS = {}, EDITOR = {}, CARD = {}, fill = (en = {}, own = {}) => Object.fromEntries(Object.entries(en).map(([k, v]) => [k, own[k] || v]));
  for (const code of LANGUAGES.slice(1)) {
    const own = { texts: {}, editor: {}, cards: {}, ...WORDS[code] };
    TEXTS[code] = fill(texts[card], own.texts[card]);
    EDITOR[code] = { ...fill(editor.all, own.editor.all), ...fill(editor[card], own.editor[card]) };
    CARD[code] = fill(cards[card] || {}, own.cards[card]);
    CARD[code].title = `${FAMILY} - ${CARD[code].name}`;
  }
  return { TEXTS, EDITOR, CARD };
}

/* The settings of every card end with the version. When a browser still keeps an old file after an update, that shows it at once. */
const signed = (Editor) => class extends Editor {
  _render() {
    super._render(); if (!this._config || !this._hass) return;
    if (!this._sign) { const n = (this._sign = document.createElement("div")); n.textContent = `${BUNDLE.name} ${BUNDLE.version}. Built with Claudio :)`; n.style.cssText = "margin-top:24px;font-size:12px;line-height:1.4;color:var(--secondary-text-color,#727272)"; }
    if (this._sign.parentNode !== this) this.append(this._sign);
  }
};
console.info(`%c ${BUNDLE.name} %c ${BUNDLE.version} `, "background:#ffd95e;color:#0a1626", "background:#0a1626;color:#fff");

/* A card in the card picker. Home Assistant tells its language only when the page is ready, so the name waits until somebody asks for it. */
function addToPicker(CARD, entry) {
  const own = () => { const ha = document.querySelector && document.querySelector("home-assistant"), { locale, language } = (ha && ha.hass) || {}; return CARD[languageOf((locale && locale.language) || language || (document.documentElement || {}).lang)]; };
  window.customCards = window.customCards || [];
  window.customCards.push({ ...entry, preview: true, get name() { return own().title; }, get description() { return own().line; } });
}

/*
 * The forecast of Home Assistant, for every card: reading it, putting it into words, and turning a card to see the next days.
 * build.mjs puts this file in front of all cards. Only the names in the next lines leave it.
 */
const { Forecast, Say, Heaven, foretell, lastLine, turning, forecastForm, withWeather, weatherSign } = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5, RAD = Math.PI / 180;
  const known = (v) => v !== null && v !== undefined && !Number.isNaN(v), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const num = (v) => (v === null || v === undefined || v === "" || Number.isNaN(+v) ? null : +v), first = (...v) => { const k = v.find(known); return k === undefined ? null : k; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const sum = (list) => { const k = list.filter(known); return k.length ? k.reduce((a, b) => a + b, 0) : null; }, top = (list) => { const k = list.filter(known); return k.length ? Math.max(...k) : null; };

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  function dayStart(ms, tz, add = 0) {
    const n = parts(ms, tz), guess = Date.UTC(n.year, n.month - 1, n.day + add), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; }, once = guess - off(guess);
    return guess - off(once);
  }

  /* ------------------------------------------------------------------ */
  /* Reading. Inside the cards everything is °C, m/s, mm and percent.    */
  /* ------------------------------------------------------------------ */
  const SPEED = { "m/s": 1, "km/h": 3.6, mph: 2.236936, kn: 1.943844, "ft/s": 3.28084 }, MM = { mm: 1, cm: 10, in: 25.4 };
  const POINTS = "N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW".split(" ");
  /* How much of the sky a word covers, for services that only send the word */
  const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, exceptional: 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
  const WET = /rain|pour|snow|hail/, SNOW = /snow/, STORM = /lightning/;

  /* A list from Home Assistant, oldest first. What the service leaves out stays null. */
  function read(list, a = {}, system = {}) {
    const f = /F/.test(a.temperature_unit || system.temperature || ""), speed = SPEED[a.wind_speed_unit] || SPEED[system.wind_speed] || SPEED["km/h"], mm = MM[a.precipitation_unit] || MM[system.accumulated_precipitation] || 1;
    const as = (v, make) => { const n = num(v); return n === null ? null : make(n); }, T = (v) => as(v, (n) => (f ? (n - 32) / 1.8 : n)), W = (v) => as(v, (n) => n / speed), side = (v) => first(num(v), POINTS.includes(String(v).toUpperCase()) ? POINTS.indexOf(String(v).toUpperCase()) * 22.5 : null);
    return (list || []).map((q) => ({
      iso: q.datetime, t: Date.parse(q.datetime), temp: T(q.temperature), low: T(q.templow), cond: q.condition || null, rain: as(q.precipitation, (n) => n * mm), chance: num(q.precipitation_probability),
      wind: W(q.wind_speed), gust: W(q.wind_gust_speed), dir: side(q.wind_bearing), cloud: num(q.cloud_coverage), uv: num(q.uv_index), night: q.is_daytime === false,
    })).filter((q) => q.t).sort((x, y) => x.t - y.t);
  }
  /* Some services date a day at midnight UTC, others at midnight at home. Both mean the same day. */
  function dateOf(q, tz) {
    const m = /^(\d{4})-(\d\d)-(\d\d)(T00:00(:00)?(\.0+)?(Z|\+00:00)?)?$/.exec(q.iso), p = m ? { year: +m[1], month: +m[2], day: +m[3] } : parts(q.t, tz);
    return `${p.year}-${p.month}-${p.day}`;
  }

  /* One subscription for all cards that look at the same service. Home Assistant sends the forecast again whenever the service has a new one. */
  const LINKS = new WeakMap();
  function listen(link, id, kind, ear) {
    const all = LINKS.get(link) || new Map(), key = `${kind} ${id}`;
    LINKS.set(link, all);
    let f = all.get(key);
    if (!f) {
      f = { list: null, failed: 0, ears: new Set() };
      all.set(key, f);
      const tell = (list) => { f.list = list; [...f.ears].forEach((call) => call()); };
      f.off = Promise.resolve().then(() => link.subscribeMessage((m) => tell((m && m.forecast) || []), { type: "weather/subscribe_forecast", forecast_type: kind, entity_id: id }));
      /* While Home Assistant starts, the service may not be there yet: the cards ask again a little later */
      f.off.catch(() => { f.failed = Date.now(); if (all.get(key) === f) all.delete(key); });
    }
    f.ears.add(ear);
    return { get list() { return f.list; }, get failed() { return f.failed; }, stop() { f.ears.delete(ear); if (f.ears.size || all.get(key) !== f) return; all.delete(key); f.off.then((off) => off && off()).catch(() => {}); } };
  }

  /* The forecast of one weather entity.
       days(now, tz, n)          [{ i, from, to, cond, hi, lo, rain, chance, wind, gust, dir, cloud, uv, hours }] from today on, [] while nothing is known. `i` counts the days from today.
       hours                     [{ t, temp, cond, rain, chance, wind, gust, dir, cloud, uv }]
       line(from, to, n, key)    n values at equal steps, both ends included, null where nothing is known */
  class Forecast {
    /* `tell` runs when something new has arrived */
    constructor(tell) { this._tell = () => { this._memo = {}; tell(); }; this._feeds = {}; this._old = {}; this._memo = {}; this._key = ""; this.state = null; }

    /* Cards call this with every new state and every new setting, so it looks first whether anything is different */
    watch(hass, id) {
      const s = (id && hass && hass.states[id]) || null, can = s ? +(s.attributes || {}).supported_features || 0 : 0, link = hass && hass.connection, bad = Object.values(this._feeds).some((f) => f.failed && Date.now() - f.failed > 3e4);
      if (s !== this.state) { this.state = s; this._memo = {}; }
      this._system = ((hass && hass.config) || {}).unit_system || {};
      const kinds = link && link.subscribeMessage ? [can & 1 ? "daily" : can & 4 ? "twice_daily" : "", can & 2 ? "hourly" : ""].filter(Boolean) : [], key = `${id} ${kinds}`;
      if (key === this._key && link === this._link && !bad) return;
      if (id !== this._id) this._old = {};
      this.stop();
      this._key = key; this._link = link; this._id = id;
      for (const kind of kinds) this._feeds[kind] = listen(link, id, kind, this._tell);
      if (Object.values(this._feeds).some((f) => f.list)) this._tell();
    }
    /* What was known stays until the next answer, for example when a dashboard moves its cards around */
    stop() {
      for (const [kind, f] of Object.entries(this._feeds)) { if (f.list && f.list.length) this._old[kind] = f.list; f.stop(); }
      this._feeds = {}; this._key = "";
    }
    /* Nothing has arrived yet, but something will */
    get waiting() { const f = Object.values(this._feeds); return !!f.length && f.every((q) => q.list === null) && !Object.keys(this._old).length; }

    _list(kind) { const f = this._feeds[kind]; return this._memo[kind] || (this._memo[kind] = read((f && f.list) || this._old[kind], (this.state || {}).attributes, this._system)); }
    get hours() { return this._memo.hours || (this._memo.hours = this._list("hourly").map((q) => ({ ...q, cloud: first(q.cloud, CLOUDS[q.cond]) }))); }

    /* What the daily forecast leaves out comes from its hours, also when a service has only hours */
    days(now, tz, n = 7) {
      const memo = `days ${Math.floor(now / MIN)} ${tz} ${n}`;
      if (this._memo[memo]) return this._memo[memo];
      const by = {}, out = [], hourly = this.hours, here = read([{ datetime: new Date(now).toISOString(), temperature: ((this.state || {}).attributes || {}).temperature }], (this.state || {}).attributes, this._system)[0].temp;
      for (const q of this._list("daily")) by[dateOf(q, tz)] = q;
      /* Day and night as two entries */
      for (const q of this._list("twice_daily")) {
        const k = dateOf(q, tz), d = by[k] || { hot: null, low: null, rain: null, chance: null, gust: null };
        by[k] = { ...(q.night && d.iso ? d : { ...d, ...q }), hot: q.night ? d.hot : q.temp, low: q.night ? q.temp : d.low, rain: sum([d.rain, q.rain]), chance: top([d.chance, q.chance]), gust: top([d.gust, q.gust]) };
      }
      for (let i = 0; i < n; i++) {
        const from = dayStart(now, tz, i), to = dayStart(now, tz, i + 1), p = parts(from, tz), d = by[`${p.year}-${p.month}-${p.day}`] || {}, hours = hourly.filter((q) => q.t >= from && q.t < to), last = hours[hours.length - 1];
        /* A few hours don't say how a whole day will be. Today only has what is left of it. */
        const whole = !!last && last.t >= to - 4 * HOUR && (i === 0 || hours[0].t <= from + 4 * HOUR), list = (k) => (whole ? hours.map((q) => q[k]) : []), temps = list("temp").filter(known);
        const told = first("hot" in d ? d.hot : d.temp), hi = first(told, temps.length ? Math.max(...temps, ...(i ? [] : [here]).filter(known)) : null, i ? null : here, d.low);
        if (hi === null) { if (i) break; continue; }
        const lo = first(d.low, temps.length ? Math.min(...temps) : null, hi), noon = hours.find((q) => q.t >= from + 12 * HOUR) || last || {}, storm = whole && hours.find((q) => STORM.test(q.cond || "")), rain = first(d.rain, sum(list("rain"))), day = hours.filter((q) => q.t >= from + 7 * HOUR && q.t < from + 19 * HOUR).map((q) => q.cloud).filter(known);
        out.push({
          i, from, to, sure: i > 0 || told !== null, hi: Math.max(hi, lo), lo: Math.min(hi, lo), rain, chance: first(d.chance, top(list("chance"))), wind: first(d.wind, top(list("wind"))), gust: first(d.gust, top(list("gust"))), dir: first(d.dir, noon.dir), uv: first(d.uv, top(list("uv"))),
          cond: d.cond || (storm ? storm.cond : rain >= 1 ? (hours.find((q) => WET.test(q.cond || "")) || {}).cond || "rainy" : noon.cond) || null, cloud: null, hours,
        });
        const o = out[out.length - 1]; o.cloud = first(d.cloud, day.length > 2 ? sum(day) / day.length : null, CLOUDS[o.cond]);
      }
      return (this._memo[memo] = out);
    }

    line(from, to, n, key = "temp") {
      const H = this.hours.filter((q) => known(q[key])), out = [];
      for (let k = 0, i = 0; k < n; k++) {
        const t = from + ((to - from) * k) / Math.max(1, n - 1);
        while (i < H.length && H[i].t < t) i++;
        const a = H[i - 1], b = H[i];
        out.push(a && b && b.t - a.t <= 6 * HOUR + MIN ? lerp(a[key], b[key], (t - a.t) / (b.t - a.t)) : b && b.t - t <= HOUR ? b[key] : a && t - a.t <= HOUR ? a[key] : null);
      }
      return out;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Sun, moon and how much of them the clouds leave                     */
  /* ------------------------------------------------------------------ */
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD), DARK = -6, EDGE = -0.833;
  /* The way of the sun and the moon on one date never changes, so it is worked out once for all cards */
  const DATES = new Map(), once = (key, make) => { if (!DATES.has(key)) { if (DATES.size > 200) DATES.clear(); DATES.set(key, make()); } return DATES.get(key); };
  const century = (ms) => (ms / DAY - 10957.5) / 36525;
  /* Height above the horizon in degrees, from the place in the sky */
  function height(ms, lat, lon, lam, bet = 0) {
    const T = century(ms), ob = 23.4393 - 0.013 * T, ra = Math.atan2(sin(lam) * cos(ob) - Math.tan(bet * RAD) * sin(ob), cos(lam)) / RAD, dec = Math.asin(sin(bet) * cos(ob) + cos(bet) * sin(ob) * sin(lam)) / RAD;
    return Math.asin(clamp(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(280.46061837 + 360.98564736629 * (T * 36525) + lon - ra), -1, 1)) / RAD;
  }
  const sunLam = (T) => { const M = 357.529 + 35999.05 * T; return 280.459 + 36000.77 * T + 1.915 * sin(M) + 0.02 * sin(2 * M); };
  const Heaven = {
    sun: (ms, lat, lon) => height(ms, lat, lon, sunLam(century(ms))),
    /* Low precision series of the Astronomical Almanac, as on the sun card */
    moon(ms, lat, lon) {
      const T = century(ms), lam = 218.32 + 481267.881 * T + 6.29 * sin(135 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T) + 0.66 * sin(235.7 + 890534.22 * T) + 0.21 * sin(269.9 + 954397.74 * T) - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T);
      const bet = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T) - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T), age = (((lam - sunLam(T)) % 360) + 360) % 360, el = height(ms, lat, lon, lam, bet);
      return { height: el - 0.95 * cos(el), age, lit: (1 - cos(bet) * cos(age)) / 2 };
    },
    /* Radiation on flat ground under a cloudless sky in W/m² (Haurwitz), and what clouds leave of it (Kasten and Czeplak) */
    clear: (el) => { const s = sin(el); return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0; },
    through: (cloud) => 1 - 0.75 * clamp((cloud || 0) / 100) ** 3.4,
    /* First moment between a and b when f passes `level`, going up (1) or down (-1) */
    cross(f, a, b, level, way) {
      const step = 10 * MIN;
      for (let t = a, was = f(a); t < b; t += step) {
        const is = f(t + step);
        if ((was - level) * way < 0 && (is - level) * way >= 0) return t + (step * (level - was)) / (is - was);
        was = is;
      }
      return null;
    },
    /* Clouds at a moment, from the hours around it or from the day */
    cloud(d, t) {
      let a = null, b = null;
      for (const q of d.hours) if (known(q.cloud)) { if (q.t <= t) a = q; else { b = q; break; } }
      if (a && b && b.t - a.t <= 6 * HOUR) return lerp(a.cloud, b.cloud, (t - a.t) / (b.t - a.t));
      const q = [a, b].find((k) => k && Math.abs(k.t - t) <= 3 * HOUR);
      return q ? q.cloud : d.cloud;
    },
    /* Sunrise, sunset and noon of a day, how long the sun could shine and how long it probably does, in hours */
    day(d, lat, lon) {
      if (d.sky || !known(lat)) return d.sky || null;
      const way = once(`day ${d.from} ${lat} ${lon}`, () => {
        const f = (t) => Heaven.sun(t, lat, lon), up = [];
        let noon = d.from, best = -99;
        for (let t = d.from; t < d.to; t += 15 * MIN) { const el = f(t); if (el > best) { best = el; noon = t; } if (el > EDGE) up.push(t); }
        return { rise: Heaven.cross(f, d.from, d.to, EDGE, 1), set: Heaven.cross(f, d.from, d.to, EDGE, -1), noon, best, long: up.length / 4, up };
      });
      const left = way.up.map((t) => Heaven.cloud(d, t));
      return (d.sky = { ...way, sun: !left.length || left.includes(null) ? null : left.reduce((a, c) => a + (1 - c / 100) / 4, 0) });
    },
    /* The night after a day: when it is dark, how clear it is (0 to 1), and the moon in it */
    night(d, next, lat, lon) {
      if (d.dark || !known(lat)) return d.dark || null;
      const n = once(`night ${d.from} ${lat} ${lon}`, () => {
        const f = (t) => Heaven.sun(t, lat, lon), g = (t) => Heaven.moon(t, lat, lon).height, noon = d.from + 12 * HOUR, mid = noon + DAY / 2, find = (level) => [Heaven.cross(f, noon, mid + 3 * HOUR, level, -1), Heaven.cross(f, mid - 3 * HOUR, noon + DAY, level, 1)], [a, b] = find(DARK), [set, rise] = find(EDGE);
        return { from: a ?? set ?? mid - 4 * HOUR, to: b ?? rise ?? mid + 4 * HOUR, set: set ?? mid - 5 * HOUR, rise: rise ?? mid + 5 * HOUR, mid, moonrise: Heaven.cross(g, noon, noon + DAY, EDGE, 1), moonset: Heaven.cross(g, noon, noon + DAY, EDGE, -1), ...Heaven.moon(mid, lat, lon) };
      }), seen = [];
      for (let t = n.from; t <= n.to; t += 30 * MIN) seen.push(Heaven.cloud(t < d.to || !next ? d : next, t));
      const c = seen.filter(known), wet = [...d.hours, ...(next ? next.hours : [])].find((q) => q.t >= n.from && q.t <= n.to && WET.test(q.cond || "")), clear = c.length ? 1 - sum(c) / c.length / 100 : null;
      return (d.dark = { ...n, clear, cond: clear === null ? null : wet ? wet.cond : clear >= 0.7 ? "clear-night" : clear >= 0.35 ? "partlycloudy-night" : "cloudy" });
    },
  };

  /* ------------------------------------------------------------------ */
  /* Words and numbers, in the language and the units of a card          */
  /* ------------------------------------------------------------------ */
  const { TEXTS } = wordsOf("forecast"), TWELVE = new Map();
  /* Does this language write 10 PM or 22? Asked once per language. */
  const twelve = (lang) => { if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10")); return TWELVE.get(lang); };
  const BFT = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  class Say {
    /* `o` holds language, units, wind_units, rain_units and texts, `state` is the weather entity */
    constructor(hass, o = {}, state = null, tz = "UTC") {
      const a = (state && state.attributes) || {}, u = (hass.config || {}).unit_system || {}, wish = (v) => (v && v !== "auto" ? v : ""), wind = wish(o.wind_units) || a.wind_speed_unit || u.wind_speed;
      this.hass = hass; this.state = state; this.tz = tz; this.lang = languageOf(wish(o.language) || hass.language); this.locale = localeOf(hass, this.lang); this.own = o.texts || {};
      this.F = /F/.test(wish(o.units) || a.temperature_unit || u.temperature || ""); this.wind = wind === "bft" || SPEED[wind] ? wind : "km/h"; this.inch = (wish(o.rain_units) || a.precipitation_unit || u.accumulated_precipitation) === "in";
    }
    raw(k) { return this.own[k] || TEXTS[this.lang][k] || ""; }
    text(k, vars = {}) { return this.raw(k).replace(/\{(\w+)\}/g, (all, v) => (v in vars ? vars[v] : all)); }
    /* The same for the page, with the numbers in `bold` standing out */
    html(k, vars = {}, bold = {}) { return esc(this.raw(k)).replace(/\{(\w+)\}/g, (all, v) => (v in bold ? `<b>${esc(bold[v])}</b>` : v in vars ? esc(vars[v]) : all)); }
    number(v, digits = 0) {
      const f = (this.hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this.locale;
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always", signDisplay: "negative" }).format(v).replace(/^-/, "\u2212");
    }
    temp(v) { return known(v) ? `${this.number(this.F ? v * 1.8 + 32 : v)}°` : "-"; }
    diff(v) { return `${this.number(Math.abs(this.F ? v * 1.8 : v))}°`; }
    speed(v, bare) { if (!known(v)) return "-"; if (this.wind === "bft") return `${BFT.filter((s) => v >= s).length}${bare ? "" : "\u00a0Bft"}`; return `${this.number(v * SPEED[this.wind], this.wind === "m/s" && v < 9.95 ? 1 : 0)}${bare ? "" : `\u00a0${this.wind}`}`; }
    water(v, bare) { return known(v) ? `${this.number(this.inch ? v / 25.4 : v, this.inch ? 2 : v < 9.95 ? 1 : 0)}${bare ? "" : `\u00a0${this.inch ? "in" : "mm"}`}` : "-"; }
    percent(v) { return known(v) ? `${this.number(v)}%` : "-"; }
    hours(v) { return known(v) ? this.text("sun_hours", { n: this.number(v) }).replace(" ", "\u00a0") : "-"; }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    time(ms, axis) {
      if (!known(ms)) return "-";
      const h = this.hass.locale || {}, f = h.time_format, ap = f === "12" || f === "24" ? f === "12" : twelve(f === "system" ? undefined : h.language || this.hass.language || "en") && twelve(this.locale);
      return new Intl.DateTimeFormat(this.locale, { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: this.tz }).format(ms);
    }
    /* What Home Assistant calls a kind of weather: "Partly cloudy" */
    sky(cond) { const h = this.hass; try { return (cond && this.state && h.formatEntityState && h.formatEntityState(this.state, cond.replace("y-night", "y"))) || ""; } catch { return ""; } }
    name(ms, o) { return new Intl.DateTimeFormat(this.locale, { ...o, timeZone: this.tz }).format(ms); }
    /* "tomorrow", "Friday", and with its date when a week isn't enough */
    day(d) { return d.i < 2 ? this.raw(d.i ? "tomorrow" : "today") : this.name(d.from + 12 * HOUR, d.i > 6 ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "long" }); }
    when(d) { return d.i < 2 ? this.day(d) : this.text("on", { day: this.day(d) }); }
  }

  /* ------------------------------------------------------------------ */
  /* What to say about the next days                                     */
  /* ------------------------------------------------------------------ */
  /* A day counts as wet from one millimeter on, unless that is unlikely */
  const isWet = (d) => (known(d.rain) ? d.rain >= 1 && (!known(d.chance) || d.chance >= 30) : known(d.chance) ? d.chance >= 50 : WET.test(d.cond || ""));
  const falls = (q) => (known(q.rain) ? q.rain >= 0.2 : known(q.chance) ? q.chance >= 60 : WET.test(q.cond || ""));
  /* The next rain or snow: when it stops or starts today, otherwise the first wet day */
  function nextRain(D, now) {
    const today = D.find((d) => !d.i), H = today ? today.hours.filter((q) => q.t + HOUR > now) : [], left = sum(H.map((q) => q.rain));
    if (H.length && falls(H[0])) { const i = H.findIndex((q, k) => !falls(q) && (!H[k + 1] || !falls(H[k + 1]))); if (i > 0) return { key: "until", d: today, t: H[i].t, rain: null, cond: H[0].cond || today.cond }; }
    else { const q = H.find(falls); if (q && (left === null || left >= 0.5)) return { key: "from", d: today, t: q.t, rain: left, cond: q.cond || today.cond }; }
    const d = D.find((q) => q.i && isWet(q));
    return d ? { key: "day", d, rain: d.rain, cond: d.cond } : null;
  }
  /* The storm of a day: from the first hour to the end of the last one, when the hours know it */
  function stormOf(d) {
    const H = d.hours.filter((q) => STORM.test(q.cond || ""));
    return H.length || STORM.test(d.cond || "") ? { d, from: H.length ? H[0].t : null, to: H.length ? H[H.length - 1].t + HOUR : null } : null;
  }

  /* Title and detail for the head of the forecast, `day` for the day they are about, `line` for the last line of a card (as HTML), and the weather of the sign next to it */
  function foretell(subject, { days: D, say, now, lat, lon, narrow }) {
    const next = D.filter((d) => d.i), one = next[0], today = D.find((d) => !d.i) || one, n = next.length, most = (f, list = next) => list.reduce((a, b) => ((f(b) ?? -99) > (f(a) ?? -99) ? b : a));
    const t = (k, d, vars) => say.text(k, { n, ...(d ? { when: say.when(d), day: say.day(d) } : {}), ...vars }), and = (html, v) => (v ? `${html}, <b>${esc(v)}</b>` : html), join = (...list) => list.filter(Boolean).join(", "), cap = (s) => s[0].toUpperCase() + s.slice(1);
    /* Tomorrow against today, unless today is only known from this moment on */
    const diff = one.hi - today.hi, same = Math.abs(diff) < 0.75, blind = !today.sure || today === one;

    /* Rain: the same words on the forecast, the rain and the plants card */
    const R = nextRain(D, now), wet = R ? { title: t(`${SNOW.test(R.cond || "") ? "snow" : "rain"}_${R.key}`, R.d, { time: R.t ? say.time(R.t) : "" }), cond: R.cond || "rainy", day: R.d } : { title: n > 1 ? t("dry_days") : t("dry", one), cond: one.cond, day: one };
    wet.line = and(esc(wet.title), R && R.rain >= 0.5 ? say.water(R.rain) : "");
    const total = sum(next.map((d) => d.rain)), wettest = most((d) => d.rain);
    wet.detail = total >= 0.5 && n > 1 ? join(say.text("rain_total", { v: say.water(total), n }), R && wettest !== R.d && wettest.i > 1 && !narrow && t("rain_most", wettest)) : R ? (known(R.d.chance) ? say.text("rain_chance", { v: say.percent(R.d.chance) }) : "") : t("dry_until", next[n - 1]);

    if (subject === "temperature") {
      const cold = most((d) => -d.lo), warm = most((d) => d.hi), [k, d] = one.hi - cold.lo > warm.hi - one.hi ? ["coldest", cold] : ["warmest", warm], change = blind ? "" : same ? say.raw("diff_same") : say.text(diff > 0 ? "diff_more" : "diff_less", { diff: say.diff(diff) });
      return { title: blind ? say.text("up_to", { v: say.temp(one.hi) }) : say.raw(same ? "same" : diff >= 5 ? "much_warmer" : diff > 0 ? "warmer" : diff > -5 ? "colder" : "much_colder"), detail: join(change, d.i > 1 && !(narrow && change) && t(k, d)), line: say.html("line_temperature", { low: say.temp(one.lo) }, { high: say.temp(one.hi) }), cond: one.cond, day: one };
    }
    if (subject === "wind") {
      /* Gusts of 75, 50 and 35 km/h, or a steady wind of 62, 39 and 25 */
      const key = next.some((d) => known(d.gust)) ? "gust" : "wind", d = most((q) => q[key]), v = d[key], force = (key === "gust" ? [9.7, 13.9, 20.8] : [7, 10.8, 17.2]).filter((q) => v >= q).length, title = t(["wind_calm", "wind_most", "wind_strong", "wind_storm"][force], d);
      return { title, detail: known(v) ? say.text(key === "gust" ? "gusts" : "winds", { v: say.speed(v) }) : "", line: force > 1 ? and(esc(title), say.speed(v)) : known(one[key]) ? say.html("up_to", {}, { v: say.speed(one[key]) }) : esc(title), cond: force > 1 ? "windy" : one.cond, day: force ? d : one };
    }
    if (subject === "sun") {
      const S = (d) => { const q = Heaven.day(d, lat, lon); return q && q.sun !== null ? q : null; }, share = (d) => { const q = S(d); return q ? q.sun / q.long : null; }, d = next.find((q) => share(q) >= 0.6), best = most(share), some = share(best) >= 0.3, uv = top(next.map((q) => q.uv)), a = S(one), longest = most((q) => (S(q) || {}).sun);
      const title = d ? t("sun_day", d) : some ? t("sun_some", best) : n > 1 ? t("sun_none") : t("sun_no", one), line = a && (a.sun >= 0.5 ? ["line_sun", {}, { v: say.hours(a.sun) }] : ["sun_no", { when: say.when(one) }]);
      return { title, detail: join(some && longest.i > 1 && longest !== d ? t("sun_most", longest) : a && !(d === one && a.sun < 0.5) ? say.text(line[0], { ...line[1], ...line[2] }) : "", uv >= 1 && !narrow && say.text("uv_up", { v: say.number(uv) })), line: line ? say.html(...line) : esc(title), cond: one.cond, day: d || (some ? best : one) };
    }
    if (subject === "moon") {
      const N = (d) => Heaven.night(d, D.find((q) => q.i === d.i + 1), lat, lon), clear = (d) => (N(d) || {}).clear, v = clear(today) ?? null, best = most(clear, D), title = v === null ? (D.length > 1 ? say.text("nights", { n: D.length }) : cap(say.day(today))) : say.raw(v >= 0.7 ? "night_clear" : v >= 0.35 ? "night_some" : "night_cloudy");
      return { title, detail: v === null ? "" : best !== today ? (clear(best) >= 0.35 ? t("night_best", best) : "") : v >= 0.35 && D.length > 1 ? say.text("night_first", { n: D.length }) : "", line: esc(title), cond: (N(today) || {}).cond || "clear-night", day: today };
    }
    if (subject === "lightning") {
      const s = D.map(stormOf).find((q) => q && (q.d.i || q.to === null || q.to > now)), v = s && s.d.gust;
      return s ? { title: t("storm_day", s.d), detail: s.from !== null ? say.text("storm_time", { from: say.time(Math.max(s.from, now)), to: say.time(s.to) }) : known(v) ? say.text("gusts", { v: say.speed(v) }) : "", line: esc(t("storm_day", s.d)), cond: s.d.cond || "lightning", day: s.d } : { title: say.raw("storm_none"), detail: n > 1 ? t("storm_days") : t("dry_until", one), line: esc(say.raw("storm_none")), cond: one.cond, day: one };
    }
    if (subject === "plants") {
      const soon = next.slice(0, 3), sure = soon.find((d) => d.lo < 0.5), frost = sure || soon.find((d) => d.lo <= 2), icy = frost && t(sure ? "frost_day" : "frost_maybe", frost), soaked = [today, one].find((d) => d.rain >= 5 && isWet(d));
      if (frost) return { title: icy, detail: say.text("frost_low", { v: say.temp(frost.lo) }), line: and(esc(icy), say.temp(frost.lo)), cond: "frost", day: frost };
      if (soaked) return { title: say.raw("water_none"), detail: t("water_rain", soaked, { v: say.water(soaked.rain) }), line: say.html("line_water", { when: say.when(soaked) }, { v: say.water(soaked.rain) }), cond: soaked.cond, day: soaked };
    }
    return subject === "all" ? { ...wet, day: one, detail: blind ? say.text("up_to", { v: say.temp(one.hi) }) : same ? say.raw("all_same") : say.text(diff > 0 ? "all_more" : "all_less", { diff: say.diff(diff) }) } : wet;
  }

  /* ------------------------------------------------------------------ */
  /* Weather signs: flat, one or two shapes                              */
  /* ------------------------------------------------------------------ */
  const CLOUD = "M7.2 19h10.3a4.3 4.3 0 0 0 .5-8.57A6.2 6.2 0 0 0 6.2 11.6 3.75 3.75 0 0 0 7.2 19z", RISEN = "M7.2 15.5h10.3a4.3 4.3 0 0 0 .5-8.57A6.2 6.2 0 0 0 6.2 8.1 3.75 3.75 0 0 0 7.2 15.5z", SUN = "#ffd45a", MOON = "#e9ecff", BLUE = "#7fdcf3";
  const cloud = `<path class="c" d="${RISEN}"/>`, drops = (n, long) => `<path d="${Array.from({ length: n }, (_, i) => `M${12.6 + (i - (n - 1) / 2) * 4} 18l${-long * 0.36} ${long}`).join("")}" stroke="${BLUE}" stroke-width="1.9" stroke-linecap="round" fill="none"/>`, flakes = (list) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.35" class="c"/>`).join("");
  const SIGNS = {
    sunny: `<circle cx="12" cy="12" r="6.6" fill="${SUN}"/>`, "clear-night": `<path class="m" d="M19 14.6A7.6 7.6 0 1 1 10.2 4.9a6.2 6.2 0 0 0 8.8 9.7z" fill="${MOON}"/>`,
    partlycloudy: `<circle cx="15.6" cy="8.6" r="5" fill="${SUN}"/><path class="c" d="${CLOUD}"/>`, "partlycloudy-night": `<path class="m" d="M20.6 9.8A5.6 5.6 0 1 1 14 2.9a4.6 4.6 0 0 0 6.6 6.9z" fill="${MOON}"/><path class="c" d="${CLOUD}"/>`, cloudy: `<path class="c" d="${CLOUD}" transform="translate(0 -2)"/>`,
    fog: '<path class="l" d="M4.5 8.5h15M7 12.5h12.5M4.5 16.5h11"/>', windy: '<path class="l" d="M4 9.5h10.2a2.6 2.6 0 1 0-2.4-3.6M4 13h13.6a2.5 2.5 0 1 1-2.4 3.4M4 16.5h6.5"/>',
    rainy: cloud + drops(2, 3.6), pouring: cloud + drops(4, 4.6), snowy: cloud + flakes([[8.4, 19], [12.4, 21.4], [16.4, 19]]), "snowy-rainy": cloud + drops(1, 3.6) + flakes([[8.2, 19.6], [16.6, 19.6]]), hail: cloud + flakes([[8.4, 19], [12.4, 21.4], [16.4, 19]]), lightning: `${cloud}<path d="M13.4 13.4l-3.6 5h3l-1.4 4.4 4.6-6h-3l1.6-3.4z" fill="${SUN}"/>`,
  };
  /* Not a kind of weather in Home Assistant: a warning for the plants */
  SIGNS.frost = '<path d="M12 4v16M5.1 8l13.8 8M5.1 16l13.8-8" stroke="#8fcdf0" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
  Object.assign(SIGNS, { "lightning-rainy": SIGNS.lightning, "windy-variant": SIGNS.windy, exceptional: SIGNS.cloudy });
  const weatherSign = (cond, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${SIGNS[cond] || SIGNS.cloudy}</svg>`;

  /* ------------------------------------------------------------------ */
  /* The last line of a card, and the turn                               */
  /* ------------------------------------------------------------------ */
  const LINE = 50, LOW = 330, STAY = 3 * MIN;
  const CSS = `
    .last{all:unset;position:relative;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;height:${LINE}px;padding:0 16px;font-size:14px;line-height:20px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
    .last::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:currentColor;opacity:.16}
    .last:focus-visible{outline:2px solid #8fe0f5;outline-offset:-3px}.last[hidden]{display:none}
    .last b{font-weight:500}.last svg{flex:none;display:block;margin:0}.last .say{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.last .go{margin-left:auto;display:flex;align-items:center;gap:7px;font-weight:500;white-space:nowrap}
    .last .c{fill:var(--sign,#fff)}.last .l{fill:none;stroke:var(--sign,#fff);stroke-width:2;stroke-linecap:round}.last.light .m{fill:#8f9bd8}
    .last.narrow .go span{display:none}
    :host{position:relative}.other{position:absolute;inset:0;z-index:2}.other>*{height:100%}
  `;
  const TURN = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 7.5A6.3 6.3 0 0 1 14.6 6M15 10.5A6.3 6.3 0 0 1 3.4 12M14.9 2.6V6.2h-3.6M3.1 15.4v-3.6h3.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const styled = (root) => { const s = document.createElement("style"); s.textContent = CSS; root.append(s); };

  /* The line itself: a button. `paint(html, floor, width)` fills it. `floor` is the color the card ends with, as hex, "" for the color of the theme. */
  function lastLine(root, go) {
    const b = document.createElement("button"), run = (e) => { e.preventDefault(); e.stopPropagation(); go(); };
    if (!root._last) { root._last = true; styled(root); }
    b.type = "button"; b.addEventListener("click", run);
    /* The cards listen for keys, too: this one stays here */
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") run(e); });
    b.paint = (say, words, floor, width) => {
      b.setAttribute("aria-label", [say.replace(/<[^>]*>/g, ""), words].filter(Boolean).join(", ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'));
      const [r, g, q] = floor ? [1, 3, 5].map((i) => parseInt(floor.slice(i, i + 2), 16)) : [0, 0, 0], light = !floor || 0.3 * r + 0.59 * g + 0.11 * q > 150;
      b.className = `last${light ? " light" : ""}${width < 330 ? " narrow" : ""}`;
      b.style.background = floor || "none"; b.style.color = floor ? (light ? "#0d2230" : "#ffffff") : ""; b.style.setProperty("--sign", floor ? (light ? "#5f7f92" : "#ffffff") : "#a3b3c2");
      put(b, `${say}<span class="go"><span>${esc(words)}</span>${TURN}</span>`);
    };
    return b;
  }

  class Turn {
    constructor(card, subject, o) {
      Object.assign(this, { card, subject, o, on: false });
      /* Weather cards bring their own forecast. The others get one here. */
      this.own = !(card._forecast instanceof Forecast);
      this.reader = this.own ? new Forecast(() => (o.ahead ? card._draw() : this.draw())) : card._forecast;
    }
    get wanted() { const c = this.card._config; return !!(c && c.weather_entity && c.forecast !== false && this.card._hass); }
    watch() { const c = this.card; if (this.own && c.isConnected && c._hass) this.reader.watch(c._hass, this.wanted ? c._config.weather_entity : null); }
    stop() { if (this.own) this.reader.stop(); if (this.on) this.turn(false, true); }
    get place() { const c = this.card, h = c._hass.config || {}, p = c._place ? c._place() : {}; return { lat: p.lat ?? h.latitude, lon: p.lon ?? h.longitude, tz: p.tz || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone }; }
    get now() { return this.card.previewNow || Date.now(); }
    /* The clouds at a moment of the next days, for cards that draw them on their front. null: nobody knows. */
    cloud(t) { const d = this.wanted && this.reader.days(this.now, this.place.tz, 3).find((q) => t >= q.from && t < q.to); return d ? Heaven.cloud(d, t) : null; }
    get units() { return this.o.units ? this.o.units(this.card) : {}; }

    /* The last line says what comes next */
    draw() {
      const { card, reader } = this, root = card.shadowRoot, box = root.querySelector("ha-card");
      if (!this.wanted || !box) { if (this.line) this.line.remove(); if (this.on) this.turn(false, true); return; }
      const c = card._config, { lat, lon, tz } = this.place, say = new Say(card._hass, { language: c.language, ...this.units }, reader.state, tz), days = reader.days(this.now, tz, clamp(Math.round(+c.forecast_days) || 7, 2, 16)), told = days.some((d) => d.i) ? foretell(this.subject, { days, say, now: this.now, lat, lon }) : null;
      this.line = this.line || lastLine(root, () => this.turn(true));
      this.line.paint(`${told ? weatherSign(told.cond) : ""}<span class="say">${told ? told.line : esc(say.raw(reader.waiting ? "wait" : "none"))}</span>`, say.raw("next"), this.o.floor ? this.o.floor(card) || "" : "", card._width || 400);
      if (this.o.edge) { this.line.style.margin = `${this.o.edge}px ${-this.o.edge}px ${-this.o.edge}px`; this.line.style.width = `calc(100% + ${2 * this.o.edge}px)`; }
      if (this.line.parentNode !== box) box.append(this.line);
      if (this.on) this.show();
    }

    /* The other side: the forecast card, as high as this one */
    show() {
      const { card, back } = this, c = card._config, plain = this.o.plain ? this.o.plain(card) : c.look === "plain", title = card._place ? card._place().title : card._title();
      const config = { type: "custom:mai-ha-forecast-card", weather_entity: c.weather_entity, focus: this.subject, look: plain ? "plain" : "landscape", days: c.forecast_days, language: c.language, motion: ["calm", "still"].includes(c.motion) ? c.motion : "full", name: title || "", show_header: !!title && c.show_header !== false, ...this.units }, key = JSON.stringify(config);
      back.previewNow = card.previewNow; back.place = this.place;
      if (key !== this.key) { this.key = key; back.setConfig(config); }
      back.hass = card._hass;
    }
    turn(on, fast) {
      const { card } = this, root = card.shadowRoot, front = root.getElementById("out") || root.querySelector("ha-card");
      if (on === this.on || (on && !customElements.get("mai-ha-forecast-card"))) return;
      this.on = on; clearTimeout(this.timer);
      if (on) {
        /* Turned again before the last turn has finished */
        if (this.other) this.other.remove();
        this.key = "";
        this.other = document.createElement("div"); this.other.className = "other"; this.back = document.createElement("mai-ha-forecast-card"); this.back.asBack(() => this.turn(false));
        /* It goes back by itself when nobody touches it anymore */
        const wait = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.turn(false), STAY); };
        for (const k of ["pointerdown", "keydown"]) this.other.addEventListener(k, (e) => { wait(); if (e.key === "Escape") { e.stopPropagation(); this.turn(false); } });
        /* A very low card grows for as long as it is turned */
        if (card.offsetHeight < LOW) card.style.minHeight = `${LOW}px`;
        this.show(); this.other.append(this.back); root.append(this.other); wait();
      }
      const gone = this.other, done = () => { if (!on) { gone.remove(); card.style.minHeight = ""; if (card._run && card._view) card._run(); } }, focus = (node) => node && node.focus && node.focus({ preventScroll: true });
      flip(this, on ? front : gone, on ? gone : front, on ? 1 : -1, fast || !card.isConnected || card._config.motion === "still" || matchMedia("(prefers-reduced-motion:reduce)").matches, () => { if (!fast) focus(on ? this.back.last : this.line); }, done);
    }
  }
  /* One side turns away, then the other one turns up. At rest nothing stays behind: no transforms, no hidden buttons to reach. */
  function flip(turn, from, to, way, still, half, done) {
    const run = (turn.run = (turn.run || 0) + 1), see = (node, on) => { node.style.visibility = on ? "" : "hidden"; node.inert = !on; };
    const spin = (node, a, b, ms, easing, then) => { const q = node.animate([a, b].map((deg) => ({ transform: `perspective(1400px) rotateY(${deg}deg)` })), { duration: ms, easing }); turn.spin = q; q.onfinish = () => { if (run === turn.run) then(); }; };
    if (turn.spin) { turn.spin.cancel(); turn.spin = null; }
    turn.card.style.zIndex = "";
    see(from, false); see(to, true);
    if (still || !from.animate) { half(); done(); return; }
    from.style.visibility = ""; to.style.visibility = "hidden";
    turn.card.style.zIndex = "1";
    spin(from, 0, 90 * way, 230, "cubic-bezier(.5,0,.9,.6)", () => { see(from, false); see(to, true); half(); spin(to, -90 * way, 0, 330, "cubic-bezier(.1,.5,.3,1)", () => { turn.spin = null; turn.card.style.zIndex = ""; done(); }); });
  }

  /* Gives a card its last line and the forecast on its back. The card itself knows nothing about it. About a card it needs to know:
       floor(card)    the color its picture ends with, as hex, "" for the color of the theme
       plain(card)    whether it has the look of the theme, then its back has it, too
       units(card)    the units it shows, for the numbers of the forecast
       edge           how far it keeps its content away from its border, in pixels
       ahead          true when its front shows something of the forecast, too: then it is drawn again with every new one */
  function turning(Card, subject, o = {}) {
    const draw = Card.prototype._draw ? "_draw" : "_update";
    class Turning extends Card {
      constructor() {
        super();
        this._turn = new Turn(this, subject, o);
        /* What nobody sees doesn't move */
        if (this._seen !== undefined) { let seen = this._seen; Object.defineProperty(this, "_seen", { get: () => seen && !this._turn.on, set: (v) => { seen = v; } }); }
      }
      static getStubConfig(hass) { return withWeather(hass, super.getStubConfig(hass)); }
      setConfig(config) { super.setConfig(config); this._turn.watch(); }
      get hass() { return this._hass; }
      set hass(hass) { super.hass = hass; this._turn.watch(); if (this._turn.on) this._turn.back.hass = hass; }
      connectedCallback() { super.connectedCallback(); this._turn.watch(); }
      disconnectedCallback() { super.disconnectedCallback(); this._turn.stop(); }
      getCardSize() { return super.getCardSize() + (this._turn.wanted ? 1 : 0); }
      [draw]() {
        const t = this._turn, held = t && t.line && this.shadowRoot.activeElement === t.line;
        super[draw]();
        if (!t || !this._config || !this._hass || !this.isConnected || !this._width) return;
        t.draw();
        if (held) t.line.focus({ preventScroll: true });
      }
    }
    return Turning;
  }

  /* ------------------------------------------------------------------ */
  /* Settings                                                            */
  /* ------------------------------------------------------------------ */
  /* A new card starts with the first weather service that has a forecast, days and hours before days only */
  function withWeather(hass, config = {}) {
    const can = (s) => (+(s.attributes || {}).supported_features || 0) & 7, worth = (s) => (can(s) & 5 ? 1 : 0) + (can(s) & 2 ? 1 : 0);
    const found = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("weather.") && can(s)).sort((a, b) => worth(b) - worth(a))[0];
    return found && !config.weather_entity ? { ...config, weather_entity: found.entity_id } : config;
  }
  /* The part of the visual editor that all cards share */
  const forecastForm = (E, ...more) => ({ type: "expandable", title: E._forecast, icon: "mdi:weather-partly-rainy", schema: [
    { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } }, { name: "forecast", selector: { boolean: {} } }, { name: "forecast_days", selector: { number: { min: 2, max: 16, step: 1, mode: "box" } } }, ...more,
  ] });

  Object.assign(Forecast, { read, isWet, nextRain, stormOf, SNOW, STORM, LINE });
  return { Forecast, Say, Heaven, foretell, lastLine, turning, forecastForm, withWeather, weatherSign };
})();

/* What each card can calculate and draw: the dashboards use it */
const LIB = {};

/*
 * Elements - Sun
 * Sun horizon, solar radiation, lux and UV index for Home Assistant, with a
 * clear-sky comparison calculated from the Home Assistant location.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-solar-card";

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("solar");

  const TEXT_GROUPS = {
    sky: ["sky_clear", "sky_light_cloud", "sky_cloudy", "sky_overcast", "sky_low_sun", "sky_twilight", "sky_night",
      "detail_day", "detail_low_sun", "detail_night", "chart_max", "chart_measured", "chart_possible"],
    horizon: ["horizon_now", "horizon_max", "field_sunrise", "field_sunset", "field_dawn", "field_noon", "field_dusk",
      "field_daylight", "field_azimuth", "points", "field_elevation", "field_moonrise", "field_moonset",
      "moon_new", "moon_waxing_crescent", "moon_first_quarter", "moon_waxing_gibbous", "moon_full",
      "moon_waning_gibbous", "moon_last_quarter", "moon_waning_crescent"],
    light: ["light_label", "light_value", "light_dark", "light_twilight", "light_dull", "light_bright",
      "light_direct", "mark_dusk", "mark_office", "mark_overcast", "mark_sun"],
    uv: ["uv_label", "uv_low", "uv_moderate", "uv_high", "uv_very_high", "uv_extreme",
      "uv_low_msg", "uv_moderate_msg", "uv_high_msg", "uv_very_high_msg", "uv_extreme_msg"],
    alert: ["uv_alert_title", "uv_low_alert", "uv_moderate_alert", "uv_high_alert", "uv_very_high_alert", "uv_extreme_alert"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    chart: ["horizon", "clarity", "arc", "none"],
    horizon_style: ["scene", "plain"],
    light_style: ["bar", "segments", "sky", "rays", "text", "none"],
    segment_colors: ["zones", "accent"],
    uv_style: ["pill", "scale", "none"],
  };

  const FIELDS = ["sunrise", "sunset", "dawn", "noon", "dusk", "daylight", "azimuth", "elevation", "moonrise", "moonset", "moon_phase"];

  const DEFAULTS = {
    language: "auto", chart: "horizon", horizon_style: "scene", horizon_fields: ["dawn", "noon", "dusk"], moon: true, light_style: "bar", segment_colors: "zones", uv_style: "pill",
    light_hide_below: 0, uv_hide_below: 0,
    uv_alert: true, uv_alert_from: 6, uv_alert_color: "level", uv_alert_pulse: false, uv_alert_hide_row: true,
    show_header: true, history: true, accent_color: "#ef9f27", forecast: true, forecast_days: 7,
  };

  /* UV bands follow the WHO index, which uses whole numbers */
  const UV_BANDS = [
    { key: "uv_low", from: 0, bg: "#97c459", ink: "#1d3305" },
    { key: "uv_moderate", from: 3, bg: "#f4c430", ink: "#3d2c00" },
    { key: "uv_high", from: 6, bg: "#f08a3c", ink: "#3f1a00" },
    { key: "uv_very_high", from: 8, bg: "#cf3a3a", ink: "#ffffff" },
    { key: "uv_extreme", from: 11, bg: "#7e4fc0", ink: "#ffffff" },
  ];
  const uvBand = (u) => UV_BANDS.filter((b) => Math.round(u) >= b.from).pop() || UV_BANDS[0];

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so the text on it can be chosen. Unknown colors become red. */
  function toHexColor(c) {
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = "#cf3a3a";
    ctx.fillStyle = Array.isArray(c) ? `rgb(${c.join(",")})` : c;
    return /^#/.test(ctx.fillStyle) ? ctx.fillStyle : "#cf3a3a";
  }
  /* For the "hide below" options. A sensor without a value stays visible, so a fault is not hidden. */
  const isBelow = (value, limit) => value !== null && value < (+limit || 0);
  /* The warning bar for this UV index, or null when it should not show */
  function uvAlert(c, uv) {
    if (!c.uv_alert || uv === null || Math.round(uv) < (+c.uv_alert_from || 0)) return null;
    const band = uvBand(uv);
    if (!c.uv_alert_color || c.uv_alert_color === "level") return { key: band.key, bg: band.bg, ink: band.ink };
    const bg = c.uv_alert_color === "red" ? "#cf3a3a" : toHexColor(c.uv_alert_color);
    return { key: band.key, bg, ink: inkOn(bg) };
  }

  const LIGHT_STATES = [
    { key: "light_dark", from: 0 }, { key: "light_twilight", from: 10 }, { key: "light_dull", from: 500 },
    { key: "light_bright", from: 10000 }, { key: "light_direct", from: 50000 },
  ];
  const lightState = (l) => LIGHT_STATES.filter((s) => l >= s.from).pop() || LIGHT_STATES[0];
  const MARKS = [["mark_dusk", 10], ["mark_office", 500], ["mark_overcast", 10000], ["mark_sun", 100000]];

  /* ------------------------------------------------------------------ */
  /* Sun math                                                            */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180, DAY = 864e5, HORIZON = -0.833;
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
  const centuries = (ms) => (ms / DAY + 2440587.5 - 2451545) / 36525;

  /* Height and compass direction from hour angle and declination, in degrees */
  function toSky(lat, ha, dec) {
    const el = Math.asin(clamp(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(ha), -1, 1)) / RAD;
    const az = Math.atan2(sin(ha), cos(ha) * sin(lat) - Math.tan(dec * RAD) * cos(lat)) / RAD + 180;
    return { el, az, ha };
  }

  /* Sun position (NOAA equations) */
  function sun(ms, lat, lon) {
    const T = centuries(ms);
    const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const om = 125.04 - 1934.136 * T;
    const lam = L + C - 0.00569 - 0.00478 * sin(om);
    const ob = 23.4392911 - 0.0130042 * T + 0.00256 * cos(om);
    const dec = Math.asin(sin(ob) * sin(lam)) / RAD;
    const y = Math.tan((ob / 2) * RAD) ** 2;
    const eot = (4 / RAD) * (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L)
      - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M));
    return { ...toSky(lat, wrap(((ms % DAY) / 6e4 + eot + 4 * lon) / 4 - 180), dec), dec, lam };
  }
  const elevation = (ms, lat, lon) => sun(ms, lat, lon).el;

  /* Moon position and phase (low precision series of the Astronomical Almanac, about 0.3°) */
  function moon(ms, lat, lon) {
    const T = centuries(ms);
    const lam = 218.32 + 481267.881 * T + 6.29 * sin(135 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T)
      + 0.66 * sin(235.7 + 890534.22 * T) + 0.21 * sin(269.9 + 954397.74 * T) - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T);
    const bet = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T) - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T);
    const par = 0.9508 + 0.0518 * cos(135 + 477198.87 * T) + 0.0095 * cos(259.3 - 413335.36 * T) + 0.0078 * cos(235.7 + 890534.22 * T);
    const ob = 23.4393 - 0.013 * T, sidereal = 280.46061837 + 360.98564736629 * (T * 36525) + lon;
    const equator = (l, b) => ({
      ra: Math.atan2(sin(l) * cos(ob) - Math.tan(b * RAD) * sin(ob), cos(l)) / RAD,
      dec: Math.asin(sin(b) * cos(ob) + cos(b) * sin(ob) * sin(l)) / RAD,
    });
    const s = sun(ms, lat, lon), S = equator(s.lam, 0), m = equator(lam, bet);
    const pos = toSky(lat, wrap(sidereal - m.ra), m.dec);
    const age = (((lam - s.lam) % 360) + 360) % 360;
    /* Angle of the lit side as seen from the ground, counterclockwise from straight up */
    const d = S.ra - m.ra;
    const limb = Math.atan2(cos(S.dec) * sin(d), sin(S.dec) * cos(m.dec) - cos(S.dec) * sin(m.dec) * cos(d)) / RAD;
    const tilt = Math.atan2(sin(pos.ha), Math.tan(lat * RAD) * cos(m.dec) - sin(m.dec) * cos(pos.ha)) / RAD;
    return { ...pos, el: pos.el - par * cos(pos.el), age, lit: (1 - cos(bet) * cos(age)) / 2, limb: limb - tilt };
  }
  const MOONS = ["new", "waxing_crescent", "first_quarter", "waxing_gibbous", "full", "waning_gibbous", "last_quarter", "waning_crescent"];
  const moonPhase = (age) => `moon_${MOONS[Math.round(age / 45) % 8]}`;

  /* First time `height` passes `level` in a list of times, going up (dir 1) or down (dir -1) */
  function crossing(times, height, level, dir) {
    for (let i = 1; i < times.length; i++) {
      let lo = times[i - 1], hi = times[i];
      if ((height(lo) - level) * dir >= 0 || (height(hi) - level) * dir < 0) continue;
      for (let k = 0; k < 14; k++) {
        const m = (lo + hi) / 2;
        if ((height(m) - level) * dir < 0) lo = m; else hi = m;
      }
      return (lo + hi) / 2;
    }
    return null;
  }

  /* The 24 hours around the nearest solar noon, for the horizon chart */
  function sunWindow(ms, lat, lon) {
    let noon = ms - sun(ms, lat, lon).ha * 24e4;
    noon -= sun(noon, lat, lon).ha * 24e4;
    const start = noon - DAY / 2, end = noon + DAY / 2, times = [];
    for (let i = 0; i <= 144; i++) times.push(start + i * 6e5);
    const h = (t) => elevation(t, lat, lon), up = times.slice(0, 73), down = times.slice(72);
    const hm = (t) => moon(t, lat, lon).el;
    return {
      start, end, noon, pts: times.map((t) => ({ t, el: h(t) })), peak: h(noon), low: Math.min(h(start), h(end)),
      rise: crossing(up, h, HORIZON, 1), set: crossing(down, h, HORIZON, -1),
      dawn: crossing(up, h, -6, 1), dusk: crossing(down, h, -6, -1),
      moonrise: crossing(times, hm, HORIZON, 1), moonset: crossing(times, hm, HORIZON, -1),
    };
  }

  /* Radiation on a flat surface under a cloudless sky, in W/m² (Haurwitz) */
  function clearSky(el) {
    const s = sin(el);
    return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0;
  }

  /* Readings averaged into 5 minute steps. The history only has changes, so a quiet sensor keeps its last value, until the next one or until it is unavailable. */
  function steady(list, now) {
    const STEP = 3e5, slots = new Map(), out = [];
    for (const { t, v } of list.filter((q) => q.t).sort((a, b) => a.t - b.t)) {
      const at = Math.floor(t / STEP), a = slots.get(at) || { sum: 0, n: 0 };
      if (!Number.isNaN(v)) { a.sum += v; a.n += 1; }
      a.last = v; slots.set(at, a);
    }
    if (!slots.size) return out;
    for (let at = slots.keys().next().value, last = NaN; (at + 0.5) * STEP < now; at++) {
      const a = slots.get(at), v = a && a.n ? a.sum / a.n : last;
      if (a) last = a.last;
      if (!Number.isNaN(v)) out.push({ t: (at + 0.5) * STEP, v });
    }
    return out;
  }

  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  function tzOffset(ms, tz) {
    const p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(ms).forEach((x) => (p[x.type] = +x.value));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }

  function dayStart(ms, tz) {
    const local = Math.floor((ms + tzOffset(ms, tz)) / DAY) * DAY;
    const guess = local - tzOffset(ms, tz);
    return local - tzOffset(guess, tz);
  }

  /* Elevation curve, sunrise, sunset and solar noon for the local day */
  function sunDay(ms, lat, lon, tz) {
    const start = dayStart(ms, tz), end = dayStart(start + 25.5 * 36e5, tz);
    const pts = [];
    for (let t = start; t <= end; t += 6e5) pts.push({ t, el: elevation(t, lat, lon) });
    const cross = (a, b) => {
      let lo = a.t, hi = b.t;
      for (let i = 0; i < 14; i++) {
        const m = (lo + hi) / 2;
        if ((elevation(m, lat, lon) > HORIZON) === (a.el > HORIZON)) lo = m; else hi = m;
      }
      return (lo + hi) / 2;
    };
    let rise = null, set = null, top = pts[0];
    pts.forEach((p, i) => {
      if (p.el > top.el) top = p;
      if (!i) return;
      const q = pts[i - 1];
      if (q.el <= HORIZON && p.el > HORIZON && rise === null) rise = cross(q, p);
      if (q.el > HORIZON && p.el <= HORIZON) set = cross(q, p);
    });
    return { start, end, pts, rise, set, noon: top.t, peak: top.el };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing helpers                                                     */
  /* ------------------------------------------------------------------ */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const n1 = (v) => v.toFixed(1);
  const label = (x, y, anchor, s, cls = "") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" class="${cls}">${esc(s)}</text>`;
  const textWidth = (s) => String(s).length * 6.3;
  const svg = (w, h, aria, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(aria)}">${body}</svg>`;
  /* Lux on a log scale: 1 lx = 0, 100,000 lx = 1 */
  const lightPos = (l) => clamp(Math.log10(Math.max(l, 1)) / 5, 0, 1);

  /* Same values, but each of the five light states gets an equal fifth of the width */
  const zoneEdges = () => [0, ...LIGHT_STATES.slice(1).map((z) => lightPos(z.from)), 1];
  function zonePos(l) {
    const p = lightPos(l), e = zoneEdges(), i = clamp(e.findIndex((v) => p < v) - 1, -1, 4), k = i < 0 ? 4 : i;
    return (k + clamp((p - e[k]) / (e[k + 1] - e[k]), 0, 1)) / 5;
  }

  /* Landmark labels under a horizontal scale, nudged left if they would touch */
  function markLabels(W, y, tr, pos = lightPos) {
    let limit = W;
    return MARKS.slice().reverse().map(([key, lx]) => {
      const s = tr(key), w = textWidth(s), x = pos(lx) * W;
      const right = Math.min(x + w / 2, limit);
      limit = right - w - 8;
      return right - w < 0 ? "" : label(right - w / 2, y, "middle", s);
    }).join("");
  }

  const mix = (a, b, k) => {
    const c = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), A = c(a), B = c(b);
    return `#${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k, 0, 1)).toString(16).padStart(2, "0")).join("")}`;
  };
  /* Sky color at the top and at the horizon, by sun height */
  const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"],
    [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
  function skyColors(el, clear) {
    let i = SKY.findIndex((k) => el < k[0]);
    if (i < 0) i = SKY.length - 1;
    const a = SKY[Math.max(0, i - 1)], b = SKY[i], k = a === b ? 0 : (el - a[0]) / (b[0] - a[0]);
    const grey = (1 - clear) * 0.85 * clamp((el + 4) / 8, 0, 1);
    const top = mix(mix(a[1], b[1], k), "#535f6c", grey), low = mix(mix(a[2], b[2], k), "#a9b3bc", grey);
    return { top, low, ground: mix(top, "#060d1a", 0.52), night: mix(top, "#1a1c4a", 0.6) };
  }
  const CLOUD = "M-20 8a8 8 0 0 1 0-16a12 12 0 0 1 22-5a9 9 0 0 1 14 6a7.5 7.5 0 0 1 4 15z";
  function moonShape(r, lit) {
    const e = n1(r * Math.abs(1 - 2 * lit));
    return `M0-${r}A${r} ${r} 0 0 1 0 ${r}A${e} ${r} 0 0 ${lit < 0.5 ? 0 : 1} 0-${r}Z`;
  }

  /* Dark, twilight, dull daylight, bright daylight, direct sun */
  const ZONES = ["#5560b8", "#dd6b4d", "#8d9fae", "#3f9fe6", "#ffc21f"];

  const LIGHT = {
    bar(W, lux, tr, aria) {
      const x = lightPos(lux) * W;
      return svg(W, 42, aria, `<rect y="3" width="${W}" height="12" rx="4" class="track"/>`
        + `<rect y="3" width="${n1(x)}" height="12" rx="4" class="on"/>`
        + `<circle cx="${n1(clamp(x, 9, W - 9))}" cy="9" r="8" class="knob"/>` + markLabels(W, 36, tr));
    },
    /* One block per light state. The current one is taller, the next ones stay faint. */
    segments(W, lux, tr, aria, id, colors) {
      const at = zonePos(lux) * 5, now = Math.min(4, Math.floor(at)), gap = 4, w = (W - gap * 4) / 5;
      const names = ["10", "500", "10k", "50k"];
      let out = "";
      for (let i = 0; i < 5; i++) {
        const x = i * (w + gap), f = clamp(at - i, 0, 1), h = i === now ? 20 : 12, y = 12 - h / 2;
        const zone = colors === "zones", fill = zone ? `fill:${ZONES[i]}` : "", full = zone ? 1 : 0.2 + i * 0.2;
        const box = (width, op) => `<rect x="${n1(x)}" y="${y}" width="${n1(width)}" height="${h}" rx="4" class="on" style="${fill};opacity:${op.toFixed(2)}"/>`;
        out += zone ? box(w, 0.24) : `<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="${h}" rx="4" class="track"/>`;
        if (f > 0 || i === now) out += box(Math.max(5, w * f), full);
        if (i < 4) out += label(x + w + gap / 2, 40, "middle", names[i]);
      }
      return svg(W, 44, aria, out);
    },
    sky(W, lux, tr, aria, id) {
      const stops = [[0, "#171c3a"], [15, "#3b3868"], [25, "#a3607c"], [32, "#e58d5b"], [43, "#b9aeb0"], [52, "#9db0c0"], [64, "#79b8ea"],
        [74, "#9ad3f8"], [81, "#ffe37d"], [90, "#ffc929"], [100, "#ffa914"]];
      const x = clamp(zonePos(lux) * W, 11, W - 11);
      return svg(W, 50, aria, `<defs><linearGradient id="${id}">${stops.map(([o, c]) => `<stop offset="${o}%" stop-color="${c}"/>`).join("")}</linearGradient></defs>`
        + `<rect y="2" width="${W}" height="22" rx="11" fill="url(#${id})"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#111" stroke-opacity=".45" stroke-width="5"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#fff" stroke-width="3"/>` + markLabels(W, 44, tr, zonePos));
    },
    rays(W, lux, tr, aria) {
      const n = 24, p = lightPos(lux), lit = Math.round(p * n);
      let out = `<circle cx="42" cy="42" r="14" class="${lit ? "onf" : "offf"}" style="opacity:${n1(0.35 + p * 0.65)}"/>`;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 360, on = i < lit, r2 = on ? 38 : 28;
        out += `<path d="M${n1(42 + 20 * sin(a))} ${n1(42 - 20 * cos(a))}L${n1(42 + r2 * sin(a))} ${n1(42 - r2 * cos(a))}" class="ray ${on ? "lit" : ""}"/>`;
      }
      return svg(84, 84, aria, out);
    },
  };

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    ha-card{padding:16px;color:var(--primary-text-color);overflow:hidden;transition:none}
    .row{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .sub{font-size:13px;line-height:1.45;color:var(--secondary-text-color)}
    .big{font-size:26px;font-weight:500;line-height:1.25;letter-spacing:-.01em;margin-top:2px}
    .val{color:var(--primary-text-color);font-weight:500;text-align:right}
    section{padding-top:12px;margin-top:12px;border-top:1px solid var(--divider-color)}
    section:first-child{padding-top:0;margin-top:0;border-top:0}
    [data-e]{cursor:pointer}
    [data-e]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
    svg{display:block;max-width:100%;margin-top:8px;overflow:visible}
    text{font-size:12px;fill:var(--secondary-text-color);font-family:inherit}
    text.strong{fill:var(--primary-text-color);font-weight:500}
    text.halo{paint-order:stroke;stroke:var(--card-background-color,var(--ha-card-background,#fff));stroke-width:4px;stroke-linejoin:round}
    .track{fill:var(--divider-color)}.on,.onf{fill:var(--accent)}.offf{fill:var(--secondary-text-color);opacity:.3}
    .knob,.dot{fill:var(--accent);stroke:var(--card-background-color,var(--ha-card-background,#fff));stroke-width:2.5}
    .ray{stroke:var(--secondary-text-color);opacity:.3;stroke-width:2.5;stroke-linecap:round}.ray.lit{stroke:var(--accent);opacity:1}
    .max{fill:none;stroke:var(--secondary-text-color);stroke-width:1.5;stroke-dasharray:6 4}
    .base{stroke:var(--secondary-text-color);stroke-width:1;opacity:.5}
    .fill{fill:var(--accent);opacity:.24}.line{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round}
    .gap{stroke:var(--secondary-text-color);stroke-width:1.5;opacity:.45}
    .ring{fill:var(--card-background-color,var(--ha-card-background,#fff));stroke:var(--secondary-text-color);stroke-width:1.5}
    .path{fill:none;stroke:var(--divider-color);stroke-width:2.5}.path.day{stroke:var(--accent);opacity:.4}.path.done{stroke:var(--accent)}
    .scene{position:relative;margin:-16px -16px 0;overflow:hidden;--ink:#fff;--dim:rgba(255,255,255,.9);--rim:rgba(255,255,255,.75);--sun:#ffd45e}
    .scene.plain{--ink:var(--primary-text-color);--dim:var(--secondary-text-color);--rim:var(--secondary-text-color);--sun:var(--accent)}
    .scene .hd,.scene .fields{position:relative;z-index:1;padding:16px 16px 0}
    .scene .hd{display:flex;justify-content:space-between;gap:12px;color:var(--ink)}
    .scene .hd>div:last-child{text-align:right;flex:none}
    .scene .sub{color:var(--dim)}.scene .num{font-size:18px;font-weight:500;line-height:1.6;margin-top:2px;padding-top:3px}
    .scene svg{margin:0;max-width:none}.scene text{fill:var(--ink)}
    .scene .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:4px 16px 16px;color:var(--ink)}
    .fields div{font-size:15px;font-weight:500;line-height:1.35;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .scene:last-child{margin-bottom:-16px}.scene .mini{display:inline-block;vertical-align:-2px;margin-right:5px}
    .scene+section{border-top:0;margin-top:0}.scene.plain+section{border-top:1px solid var(--divider-color);margin-top:0}
    .hp{fill:none;stroke:var(--rim);stroke-width:1.6}.hl{stroke:var(--rim);stroke-width:1.2}
    .hd2{fill:#fff;opacity:.2}.plain .hd2{fill:#8fbbe8;opacity:.45}.hn{opacity:.9}.plain .hn{fill:#454789;opacity:.85}
    .got{fill:var(--sun);opacity:.62}.gotline{fill:none;stroke:var(--sun);stroke-width:1.6;stroke-linejoin:round}
    .later{fill:var(--sun);opacity:.2}.laterline{fill:none;stroke:var(--sun);stroke-width:2;stroke-dasharray:.1 5;stroke-linecap:round}
    .drop{stroke:var(--ink);stroke-width:1.2;stroke-dasharray:2 3;opacity:.8}.gotdot{fill:var(--sun);stroke:var(--ink);stroke-width:1.5}
    .sun0{fill:none;stroke:var(--sun);stroke-width:1.6;opacity:.75}.sun1{fill:var(--sun)}
    .moon0{fill:#2b3150}.moon1{fill:#f4edd6}.crater{fill:#8a8468;opacity:.28}.plain .moon0{fill:#8b8f9c}.plain .moon1{fill:#e9d9a0}
    .rays{display:flex;align-items:center;gap:16px}.rays svg{margin:0;flex:none}
    .rays .big{font-size:22px;margin:0}
    .pill{display:inline-block;min-width:26px;text-align:center;border-radius:6px;padding:1px 7px;font-weight:500;margin-right:8px}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;margin:-16px -16px 16px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}
    .alert svg{margin:0;flex:none}.alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
    .alert .pulse{animation:pulse 2.4s ease-in-out infinite}@keyframes pulse{50%{opacity:.25}}
    @media (prefers-reduced-motion:reduce){.alert .pulse{animation:none}}
    .alert+.scene{margin-top:-16px}.alert+section{border-top:0;margin-top:0;padding-top:0}
    .uv{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .uv .msg{text-align:right;color:var(--primary-text-color)}
    .scale{display:flex;gap:3px;margin:10px 0 6px}.scale i{flex:1;height:10px;border-radius:3px;opacity:.22}.scale i.lit{opacity:1}
  `;

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  let uid = 0;

  class MaiHaSolarCard extends HTMLElement {
    constructor() {
      super();
      /* The style goes in first: without display:block the card has no width to measure */
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS}</style><div id="out"></div>`;
      this._id = `mai-solar-${++uid}`;
      this._width = 0;
      this._hist = [];
      this._histKey = "";
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      for (const key of Object.keys(OPTIONS)) {
        if (config[key] && !OPTIONS[key].includes(config[key])) {
          throw new Error(`${key}: "${config[key]}" is not valid. Use one of: ${OPTIONS[key].join(", ")}`);
        }
      }
      const wrong = [].concat(config.horizon_fields || []).find((f) => !FIELDS.includes(f));
      if (wrong) throw new Error(`horizon_fields: "${wrong}" is not valid. Use any of: ${FIELDS.join(", ")}`);
      this._config = { ...DEFAULTS, ...config, texts: config.texts || {} };
      this._draw();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      const ids = this._entities();
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale
        || ids.some((e) => old.states[e] !== hass.states[e])) this._draw();
    }

    getCardSize() { return this._config && this._config.chart === "none" ? 3 : 6; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

    static getStubConfig(hass) {
      const all = hass ? Object.values(hass.states).filter((s) => s.entity_id.startsWith("sensor.")) : [];
      const find = (test) => (all.find(test) || {}).entity_id || "";
      const a = (s) => s.attributes || {};
      return {
        name: ((hass || {}).config || {}).location_name || "",
        radiation_entity: find((s) => a(s).device_class === "irradiance"),
        lux_entity: find((s) => a(s).device_class === "illuminance"),
        uv_entity: find((s) => /uv index/i.test(a(s).unit_of_measurement || "") || /uv_index|uv_radiation/.test(s.entity_id)),
      };
    }

    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => {
        const w = Math.round(e.contentRect.width);
        if (w && w !== this._width) { this._width = w; this._draw(); }
      });
      this._ro.observe(this);
      this._timer = setInterval(() => this._draw(), 6e4);
      this._draw();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      clearInterval(this._timer);
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock. Home Assistant never sets it. */
    get _now() { return this.previewNow || Date.now(); }

    _entities() {
      const c = this._config || {};
      return [c.radiation_entity, c.lux_entity, c.uv_entity].filter(Boolean);
    }

    _place() {
      const c = this._config, h = this._hass.config || {};
      const num = (v) => (v === "" || v === null || v === undefined || Number.isNaN(+v) ? null : +v);
      const lat = num(c.latitude), lon = num(c.longitude);
      const own = lat !== null && lon !== null;
      return {
        lat: own ? lat : h.latitude, lon: own ? lon : h.longitude,
        tz: c.time_zone || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        name: c.name || h.location_name || "",
        /* The top line, title and time, needs a title. Without one it takes no space. */
        title: c.show_header ? String(c.name || "").trim() : "",
      };
    }

    _value(id) {
      const s = id && this._hass.states[id];
      if (!s) return null;
      const v = parseFloat(s.state);
      if (Number.isNaN(v)) return null;
      const u = ((s.attributes || {}).unit_of_measurement || "").toLowerCase();
      if (u.startsWith("btu")) return v * 3.15459;
      if (u === "klx") return v * 1000;
      return v;
    }

    _sunDay(ms, p) {
      const key = [dayStart(ms, p.tz), p.lat, p.lon].join();
      if (!this._cache) this._cache = new Map();
      if (!this._cache.has(key)) {
        if (this._cache.size > 4) this._cache.clear();
        this._cache.set(key, sunDay(ms, p.lat, p.lon, p.tz));
      }
      return this._cache.get(key);
    }

    _window(ms, p) {
      const old = this._win;
      if (old && old.key === `${p.lat},${p.lon}` && ms >= old.start && ms < old.end) return old;
      this._win = { ...sunWindow(ms, p.lat, p.lon), key: `${p.lat},${p.lon}` };
      return this._win;
    }

    /* Today's radiation from the recorder, averaged into 5 minute steps */
    async _loadHistory(start) {
      const id = this._config.radiation_entity, h = this._hass;
      if (!id || !h.callWS || !this._config.history || !["clarity", "horizon"].includes(this._config.chart)) return;
      const now = this._now, from = Math.round(start / 6e5) * 6e5, key = [id, from, Math.floor(now / 3e5)].join();
      if (key === this._histKey) return;
      if (!this._histKey.startsWith(`${id},${from},`)) this._hist = [];
      this._histKey = key;
      try {
        const res = await h.callWS({
          type: "history/history_during_period", entity_ids: [id],
          start_time: new Date(from).toISOString(), end_time: new Date(now).toISOString(),
          minimal_response: true, no_attributes: true, significant_changes_only: false,
        });
        if (key !== this._histKey) return;
        const unit = ((h.states[id] && h.states[id].attributes) || {}).unit_of_measurement || "";
        const k = unit.toLowerCase().startsWith("btu") ? 3.15459 : 1;
        this._hist = steady(((res && res[id]) || []).map((s) => ({ t: (s.lu || s.lc) * 1000, v: parseFloat(s.s) * k })), now);
        this._draw();
      } catch (err) {
        console.warn(`${TAG}: no history available`, err);
      }
    }

    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }

    _locale() { return localeOf(this._hass, this._lang()); }

    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }

    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format;
      const loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._lang();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }

    _time(ms, tz) {
      if (ms === null || ms === undefined) return "-";
      const ap = this._ampm();
      return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms);
    }

    /* ---- Drawing ---- */
    _draw() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, root = this.shadowRoot.getElementById("out"), lang = this._lang();
      const accent = Array.isArray(c.accent_color) ? `rgb(${c.accent_color.join(",")})` : c.accent_color;
      const raw = (k) => c.texts[k] || TEXTS[lang][k];
      if (!this._entities().length && !["horizon", "arc"].includes(c.chart)) {
        root.innerHTML = `<ha-card><div class="sub">${esc(raw("no_sensor"))}</div></ha-card>`;
        return;
      }

      const W = Math.max(220, this._width - 34), now = this._now, p = this._place();
      const day = this._sunDay(now, p), el = elevation(now, p.lat, p.lon), up = el > HORIZON;
      const rad = this._value(c.radiation_entity), lux = this._value(c.lux_entity), uv = this._value(c.uv_entity);
      const possible = clearSky(el), lowSun = up && (el < 5 || possible < 40);
      const ratio = rad !== null && possible > 0 ? rad / possible : null;
      const nextRise = day.rise !== null && now < day.rise ? day.rise : this._sunDay(day.end + 36e5, p).rise;

      const vars = {
        name: p.name, time: this._time(now, p.tz),
        elevation: this._number(Math.max(0, el)), possible: this._number(possible),
        radiation: rad === null ? "-" : this._number(rad),
        clarity: ratio === null ? "-" : this._number(clamp(ratio * 100, 0, 100)),
        lux: lux === null ? "-" : this._number(lux, lux < 10 ? 1 : 0),
        light_state: lux === null ? "" : raw(lightState(lux).key),
        uv: uv === null ? "-" : this._number(uv, 1), uv_level: uv === null ? "" : raw(uvBand(uv).key),
        sunrise: this._time(up ? day.rise : nextRise, p.tz), sunset: this._time(day.set, p.tz),
      };
      const tr = (k, swap) => raw(k).replace(/\{(\w+)\}/g, (m, v) => (swap && v in swap ? swap[v] : v in vars ? vars[v] : m));

      let sky = "sky_night", detail = "detail_night";
      if (!up && el > -6) sky = "sky_twilight";
      if (up && rad === null) { sky = "sky_unknown"; detail = "detail_unknown"; }
      else if (lowSun) { sky = "sky_low_sun"; detail = "detail_low_sun"; }
      else if (up) {
        sky = ratio > 0.85 ? "sky_clear" : ratio > 0.6 ? "sky_light_cloud" : ratio > 0.35 ? "sky_cloudy" : "sky_overcast";
        detail = "detail_day";
      }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
      const alert = c.uv_entity ? uvAlert(c, uv) : null;
      let html = alert ? this._alert(alert, uv, tr, tap(c.uv_entity)) : "", start = day.start;
      if (c.chart === "horizon") {
        const win = this._window(now, p);
        start = win.start;
        html += this._horizon(win, now, p, { el, rad, ratio, lowSun, up, sky, detail }, vars, tr, tap(c.radiation_entity || (this._hass.states["sun.sun"] ? "sun.sun" : "")));
      } else if (c.show_header || c.chart !== "none") {
        html += `<div${tap(c.radiation_entity)}>`;
        if (p.title) html += `<div class="row sub"><span>${esc(p.title)}</span><span>${esc(vars.time)}</span></div>`;
        html += `<div class="big">${esc(tr(sky))}</div><div class="sub">${esc(tr(detail))}</div>`;
        if (c.chart === "clarity") html += this._clarity(W, day, now, up && !lowSun ? rad : null, possible, tr, p.tz);
        if (c.chart === "arc") html += this._arc(W, day, now, el, uv, tr, p.tz);
        html += "</div>";
      }
      if (c.lux_entity && c.light_style !== "none" && !isBelow(lux, c.light_hide_below)) html += this._light(W, lux, tr, tap(c.lux_entity));
      if (c.uv_entity && c.uv_style !== "none" && !(alert && c.uv_alert_hide_row) && !isBelow(uv === null ? null : Math.round(uv), c.uv_hide_below)) {
        html += this._uv(uv, vars, tr, tap(c.uv_entity));
      }

      /* With every part hidden, show nothing instead of an empty box */
      root.innerHTML = html ? `<ha-card style="--accent:${esc(accent)}">${html}</ha-card>` : "";
      root.querySelectorAll("[data-e]").forEach((n) => {
        const open = () => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } }));
        n.addEventListener("click", open);
        n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
      this._loadHistory(start);
    }

    /* The sun's real path over 24 hours. The area under it fills by the share of
       possible sun that was measured: up to the path when clear, low when cloudy. */
    _horizon(win, now, p, sky, vars, tr, tap) {
      const c = this._config, id = this._id, W = Math.max(250, this._width - 2), scene = c.horizon_style === "scene";
      const base = 122, H = 170, { el } = sky, peak = Math.max(win.peak, 1);
      /* Higher in summer, lower in winter, but never too flat to read */
      const rise = 50 + 56 * clamp(peak / 65, 0, 1), drop = 26, slope = rise / peak;
      const X = (t) => ((t - win.start) / (win.end - win.start)) * W;
      /* Below the horizon the curve levels off, with the same slope at the crossing */
      const Y = (e) => (e >= 0 ? base - e * slope : base + drop * (1 - Math.exp((e * slope) / drop)));
      const line = (list) => list.map(([x, y], i) => `${i ? "L" : "M"}${n1(x)} ${n1(y)}`).join("");
      const path = line(win.pts.map((q) => [X(q.t), Y(q.el)])), area = `${path}L${W} ${base}L0 ${base}Z`, x = X(now), y = Y(el);
      const clear = sky.ratio === null || !sky.up ? 1 : clamp(sky.lowSun ? Math.max(sky.ratio, 0.6) : sky.ratio, 0, 1);
      const col = skyColors(el, clear);

      /* Measured share of the possible sun, along the path */
      const share = this._hist.filter((q) => q.t >= win.start && q.t < now).map((q) => ({ ...q, el: elevation(q.t, p.lat, p.lon) }));
      if (sky.rad !== null) share.push({ t: now, v: sky.rad, el });
      const got = share.filter((q) => q.el > 0).map((q) => [X(q.t), base - (base - Y(q.el)) * clamp(q.v / Math.max(clearSky(q.el), 15), 0, 1)]);

      /* The rest of the day as the weather service expects it, starting from what is measured now */
      const later = [], own = sky.up && sky.ratio !== null ? clamp(sky.ratio, 0, 1) : null;
      if (this._turn) for (const q of [{ t: now, el }, ...win.pts.filter((k) => k.t > now)]) {
        if (q.el <= 0) { if (later.length) break; continue; }
        const cloud = this._turn.cloud(q.t);
        if (cloud === null) break;
        const share = Heaven.through(cloud), k = own === null ? 0 : Math.max(0, 1 - (q.t - now) / 54e5);
        later.push([X(q.t), base - (base - Y(q.el)) * (share + (own - share) * k)]);
      }

      let out = `<defs><clipPath id="${id}d"><rect width="${n1(x)}" height="${base}"/></clipPath><clipPath id="${id}n"><rect y="${base}" width="${n1(x)}" height="80"/></clipPath>`
        + `<clipPath id="${id}u"><rect y="-300" width="${W}" height="${300 + base}"/></clipPath>`
        + `<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-96" y2="${base}"><stop offset="0" stop-color="${col.top}"/><stop offset=".42" stop-color="${mix(col.top, col.low, 0.1)}"/><stop offset="1" stop-color="${col.low}"/></linearGradient>`
        + `<radialGradient id="${id}g"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".45"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>`;
      if (scene) {
        out += `<rect y="-300" width="${W}" height="${300 + base}" fill="url(#${id}s)"/><rect y="${base}" width="${W}" height="400" fill="${col.ground}"/>`;
        const dark = clamp((-el - 5) / 8, 0, 1);
        if (dark > 0) {
          for (let i = 0; i < 34; i++) {
            const sx = (i * 0.61803 + 0.07) % 1, sy = (i * 0.75487 + 0.13) % 1;
            out += `<circle cx="${n1(sx * W)}" cy="${n1(-92 + sy * (base + 78))}" r="${i % 5 ? 0.8 : 1.3}" fill="#fff" opacity="${(dark * (0.35 + (i % 4) * 0.18)).toFixed(2)}"/>`;
          }
        }
      }
      out += `<path d="${area}" clip-path="url(#${id}n)" class="hn"${scene ? ` style="fill:${col.night}"` : ""}/>`;
      out += `<path d="${area}" clip-path="url(#${id}d)" class="hd2"/>`;
      if (got.length > 1) {
        out += `<path d="${line(got)}L${n1(got[got.length - 1][0])} ${base}L${n1(got[0][0])} ${base}Z" class="got"/><path d="${line(got)}" class="gotline"/>`;
      }
      if (later.length > 1) out += `<path d="${line(later)}L${n1(later[later.length - 1][0])} ${base}L${n1(later[0][0])} ${base}Z" class="later"/><path d="${line(later)}" class="laterline"/>`;

      if (scene && sky.up) out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(24 + 34 * clear)}" fill="url(#${id}g)" opacity="${n1(0.25 + 0.75 * clear)}" clip-path="url(#${id}u)"/>`;
      out += `<path d="${path}" class="hp"/><path d="M0 ${base}H${W}" class="hl"/>`;
      if (c.moon) {
        const m = moon(now, p.lat, p.lon), mx = clamp((0.5 + m.ha / 360) * W, 14, W - 14);
        const my = m.el >= 0 ? base - 12 - (m.el / 90) * 96 : base + 12 + (-m.el / 90) * 26;
        out += `<g transform="translate(${n1(mx)} ${n1(my)}) rotate(${n1(270 - m.limb)})" opacity="${m.el > HORIZON ? 1 : 0.5}">`
          + `<circle r="9" class="moon0"${sky.up ? ' style="opacity:.28"' : ""}/><path d="${moonShape(9, m.lit)}" class="moon1"/><g class="crater"><circle cx="3" cy="-3" r="1.9"/><circle cx="4" cy="3.4" r="1.2"/><circle cx="-2.6" cy="2" r="1.6"/></g></g>`;
      }
      if (got.length && sky.up && sky.rad !== null) {
        const gy = got[got.length - 1][1];
        out += `<path d="M${n1(x)} ${base}V${n1(y)}" class="drop"/>` + (gy - y > 18 ? `<circle cx="${n1(x)}" cy="${n1(gy)}" r="4" class="gotdot"/>` : "");
      }
      out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="12" class="sun0"/><circle cx="${n1(x)}" cy="${n1(y)}" r="12" class="sun1" clip-path="url(#${id}u)"/>`;
      if (scene && sky.up && clear < 0.85) {
        const spots = [[x + 9, y + 8, 0.85], [W * 0.15, 44, 0.9], [W * 0.86, 36, 1.15], [W * 0.41, 24, 0.7], [W * 0.68, 26, 0.75], [W * 0.27, 26, 0.6]];
        spots.slice(0, 1 + Math.round((1 - clear) * 6)).forEach(([cx, cy, k], i) => {
          out += `<path d="${CLOUD}" transform="translate(${n1(cx)} ${n1(cy)}) scale(${k})" fill="#fff" opacity="${i ? (0.18 + 0.3 * (1 - clear)).toFixed(2) : 0.96}"/>`;
        });
      }
      const time = (t) => this._time(t, p.tz);
      if (win.rise !== null && win.set !== null) {
        const a = `↑ ${time(win.rise)}`, b = `↓ ${time(win.set)}`;
        /* On very short days, move the two times outward so they don't touch */
        const push = Math.max(0, (textWidth(a) + textWidth(b) + 14 - (X(win.set) - X(win.rise))) / 2) - 2;
        out += label(X(win.rise) - push, base + 18, "start", a) + label(X(win.set) + push, base + 18, "end", b);
      }

      const fields = c.horizon_fields || [];
      let html = `<div class="scene ${scene ? "" : "plain"}"${tap}><div class="hd"><div>`;
      if (p.title) html += `<div class="sub">${esc(p.title)}</div>`;
      html += `<div class="big">${esc(tr(sky.sky))}</div><div class="sub">${esc(tr(sky.detail))}</div></div><div>`;
      if (p.title) html += `<div class="sub">${esc(vars.time)}</div>`;
      if (sky.up && sky.rad !== null) html += `<div class="num">${esc(tr("horizon_now"))}</div><div class="sub">${esc(tr("horizon_max"))}</div>`;
      html += `</div></div>${svg(W, fields.length ? H - 14 : H - 24, `${tr(sky.sky)}, ${tr(sky.detail)}`, out)}`;
      if (fields.length) {
        const value = this._fields(win, now, p, tr);
        html += `<div class="fields">${fields.map((f) => {
          if (f !== "moon_phase") return `<div><span>${esc(tr(`field_${f}`))}</span>${esc(value[f]())}</div>`;
          const m = moon(now, p.lat, p.lon);
          return `<div><span>${esc(tr(moonPhase(m.age)))}</span><svg class="mini" viewBox="-10 -10 20 20" width="16" height="16" aria-hidden="true"><g transform="rotate(${n1(270 - m.limb)})"><circle r="9" class="moon0"/><path d="${moonShape(9, m.lit)}" class="moon1"/></g></svg>${Math.round(m.lit * 100)}%</div>`;
        }).join("")}</div>`;
      }
      return `${html}</div>`;
    }

    _fields(win, now, p, tr) {
      const time = (t) => () => this._time(t, p.tz), s = sun(now, p.lat, p.lon);
      const points = tr("points").split(",");
      return {
        sunrise: time(win.rise), sunset: time(win.set), dawn: time(win.dawn), noon: time(win.noon), dusk: time(win.dusk),
        moonrise: time(win.moonrise), moonset: time(win.moonset),
        daylight: () => {
          if (win.rise === null || win.set === null) return win.peak > HORIZON ? "24 h" : "0 h";
          const m = Math.round((win.set - win.rise) / 6e4);
          return `${Math.floor(m / 60)} h ${m % 60} min`;
        },
        azimuth: () => `${Math.round(s.az)}° ${points[Math.round(s.az / 45) % 8]}`,
        elevation: () => `${this._number(s.el, 1)}°`,
      };
    }

    _clarity(W, day, now, rad, possible, tr, tz) {
      const H = 172, base = 148, top = 30;
      const polar = day.rise === null || day.set === null || day.rise > day.set;
      const a = polar ? day.start : day.rise - 18e5, b = polar ? day.end : day.set + 18e5;
      const hist = this._hist.filter((q) => q.t >= a && q.t <= Math.min(b, now));
      if (rad !== null) hist.push({ t: now, v: rad });
      const peak = clearSky(day.peak), max = Math.max(peak, ...hist.map((q) => q.v), 50);
      const X = (t) => ((t - a) / (b - a)) * W, Y = (v) => base - (v / max) * (base - top);
      const path = (list) => list.map((q, i) => `${i ? "L" : "M"}${n1(X(q.t))} ${n1(Y(q.v))}`).join("");
      const curve = day.pts.filter((q) => q.t >= a && q.t <= b).map((q) => ({ t: q.t, v: clearSky(q.el) }));
      let out = "";
      if (hist.length > 1) {
        const d = path(hist);
        out += `<path d="${d}L${n1(X(hist[hist.length - 1].t))} ${base}L${n1(X(hist[0].t))} ${base}Z" class="fill"/><path d="${d}" class="line"/>`;
      }
      out += `<path d="${path(curve)}" class="max"/><path d="M0 ${base}H${W}" class="base"/>`;
      const x = X(now), xn = X(day.noon), nearNoon = Math.abs(x - xn) < 24;
      const clash = Math.abs(x - xn) < textWidth(tr("chart_max")) / 2 + 20 && Y(possible) - Y(peak) < 14;
      if (!(rad !== null && clash)) out += label(clamp(xn, 60, W - 60), Y(peak) - 9, "middle", tr("chart_max"));
      if (rad !== null) {
        const py = Y(possible), my = Y(rad), after = x >= xn, close = Math.abs(py - my) < 16;
        const ps = tr("chart_possible"), ms = tr("chart_measured");
        out += `<path d="M${n1(x)} ${n1(my)}V${n1(py)}" class="gap"/><path d="M${n1(x)} ${base}V${n1(my)}" class="line" style="stroke-width:3"/>`;
        out += `<circle cx="${n1(x)}" cy="${n1(py)}" r="4" class="ring"/><circle cx="${n1(x)}" cy="${n1(my)}" r="7" class="dot"/>`;
        const pw = textWidth(ps);
        if (nearNoon) out += label(clamp(x, pw / 2, W - pw / 2), py - 12, "middle", ps);
        else if (after) out += label(Math.min(x + 12, W - pw), py - 2, "start", ps, "halo");
        else out += label(Math.max(x - 12, pw), py - 2, "end", ps, "halo");
        const mw = textWidth(ms) + 8, left = after ? x - 14 - mw > 0 : x + 14 + mw > W;
        const ly = clamp(my + (close ? 22 : 4), top + 6, base - 8);
        out += label(left ? x - 14 : x + 14, ly, left ? "end" : "start", ms, "strong halo");
      }
      if (!polar) {
        for (const t of [day.rise, day.set]) {
          const s = this._time(t, tz), w = textWidth(s) / 2;
          out += label(clamp(X(t), w, W - w), H - 6, "middle", s);
        }
      }
      return svg(W, H, `${tr("chart_measured")}, ${tr("chart_possible")}`, out);
    }

    _arc(W, day, now, el, uv, tr, tz) {
      const low = Math.min(...day.pts.map((q) => q.el)), peak = Math.max(day.peak, 8);
      const H = 156, top = 20, base = 112, floor = 138;
      const X = (t) => ((t - day.start) / (day.end - day.start)) * W;
      const Y = (e) => (e >= 0 ? base - (e / Math.max(peak, 25)) * (base - top) : base + (e / Math.min(low, -1)) * (floor - base));
      const path = (list) => list.map((q, i) => `${i ? "L" : "M"}${n1(X(q.t))} ${n1(Y(q.el))}`).join("");
      const lit = day.pts.filter((q) => q.el > HORIZON), done = lit.filter((q) => q.t <= now);
      if (el > HORIZON) done.push({ t: now, el });
      const band = uv === null ? null : uvBand(uv), x = clamp(X(now), 15, W - 15), y = Y(el);
      let out = `<path d="${path(day.pts)}" class="path"/><path d="M0 ${base}H${W}" class="base"/>`;
      if (lit.length > 1) out += `<path d="${path(lit)}" class="path day"/>`;
      if (done.length > 1) out += `<path d="${path(done)}" class="path done"/>`;
      if (day.rise !== null && day.set !== null) {
        out += label(X(day.rise), base + 17, "start", this._time(day.rise, tz)) + label(X(day.set), base + 17, "end", this._time(day.set, tz));
      }
      const fill = el > HORIZON ? (band ? band.bg : "var(--accent)") : "var(--secondary-text-color)";
      out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="14" style="fill:${fill}" stroke="var(--card-background-color,#fff)" stroke-width="3"/>`;
      if (el > HORIZON && uv !== null) {
        out += `<text x="${n1(x)}" y="${n1(y + 4.5)}" text-anchor="middle" style="fill:${band.ink};font-weight:500;font-size:13px">${Math.round(uv)}</text>`;
      }
      return svg(W, H, `${Math.round(el)}°, UV ${uv === null ? "-" : Math.round(uv)}`, out);
    }

    _light(W, lux, tr, tap) {
      const style = this._config.light_style, l = lux === null ? 0 : lux, value = tr("light_value");
      if (style === "rays") {
        /* The state has its own line here, so drop it from the value */
        const short = tr("light_value", { light_state: "" }).replace(/[\s,.;:·-]+$/, "");
        return `<section class="rays"${tap}>${LIGHT.rays(W, l, tr, value)}<div><div class="sub">${esc(tr("light_label"))}</div>`
          + `<div class="big">${esc(short)}</div><div class="sub">${esc(lux === null ? "" : tr(lightState(lux).key))}</div></div></section>`;
      }
      const head = `<div class="row sub"><span>${esc(tr("light_label"))}</span><span class="val">${esc(value)}</span></div>`;
      return `<section${tap}>${head}${LIGHT[style] ? LIGHT[style](W, l, tr, value, `${this._id}l`, this._config.segment_colors) : ""}</section>`;
    }

    _alert(alert, uv, tr, tap) {
      const own = this._config.texts, level = own[alert.key] || tr(alert.key).toLowerCase();
      /* A rewritten UV message is used here too, unless the bar has its own text */
      const msg = tr(own[`${alert.key}_alert`] || !own[`${alert.key}_msg`] ? `${alert.key}_alert` : `${alert.key}_msg`);
      /* The delay keeps the pulse in step when the card redraws */
      const pulse = this._config.uv_alert_pulse ? ` class="pulse" style="animation-delay:-${Date.now() % 2400}ms"` : "";
      return `<div class="alert"${tap} style="background:${alert.bg};color:${alert.ink}"><b>`
        + `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"${pulse}><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>`
        + `${esc(tr("uv_alert_title", { uv: Math.round(uv), uv_level: level }))}</b><span>${esc(msg)}</span></div>`;
    }

    _uv(uv, vars, tr, tap) {
      const band = uvBand(uv || 0), n = uv === null ? "-" : Math.round(uv);
      const pill = `<span class="pill" style="background:${band.bg};color:${band.ink}">${n}</span>`;
      const msg = uv === null ? "" : tr(`${band.key}_msg`);
      if (this._config.uv_style === "scale") {
        let bars = "";
        for (let i = 1; i <= 11; i++) bars += `<i class="${uv !== null && Math.round(uv) >= i ? "lit" : ""}" style="background:${uvBand(i).bg}"></i>`;
        return `<section${tap}><div class="row sub"><span>${esc(tr("uv_label"))}</span><span class="val">${pill}${esc(vars.uv_level)}</span></div>`
          + `<div class="scale">${bars}</div><div class="sub">${esc(msg)}</div></section>`;
      }
      return `<section class="uv sub"${tap}><span>${esc(tr("uv_label"))}</span><span class="msg">${pill}${esc(msg)}</span></section>`;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  const toRgb = (c) => {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
    return m ? m.slice(1).map((x) => parseInt(x, 16)) : c;
  };
  const toHex = (c) => (Array.isArray(c) ? `#${c.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")}` : c);

  function editorSchema(L, T) {
    const sensor = (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } });
    const optionLabel = (name, value) => (name === "language" && value !== "auto" ? languageName(value) : L[value]);
    const choice = (name) => ({
      name, selector: { select: { mode: "dropdown", options: OPTIONS[name].map((value) => ({ value, label: optionLabel(name, value) })) } },
    });
    const texts = (group, icon) => ({
      type: "expandable", name: "texts", title: L[`_${group}`], icon,
      schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })),
    });
    return [
      { name: "name", selector: { text: {} } },
      sensor("radiation_entity"), sensor("lux_entity"), sensor("uv_entity"),
      { type: "expandable", title: L._hor, icon: "mdi:weather-sunset", schema: [
        choice("horizon_style"),
        { name: "horizon_fields", selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: T[`field_${value}`] })) } } },
        { name: "moon", selector: { boolean: {} } },
      ] },
      { type: "expandable", title: L._al, icon: "mdi:alert-outline", schema: [
        { name: "uv_alert", selector: { boolean: {} } },
        { type: "grid", name: "", schema: [
          { name: "uv_alert_from", selector: { number: { min: 0, max: 11, step: 1, mode: "box" } } },
          { name: "uv_alert_color", selector: { select: { mode: "dropdown", custom_value: true, options: ["level", "red"].map((value) => ({ value, label: L[value] })) } } },
        ] },
        { name: "uv_alert_pulse", selector: { boolean: {} } },
        { name: "uv_alert_hide_row", selector: { boolean: {} } },
      ] },
      forecastForm(L),
      { type: "grid", name: "", schema: [choice("chart"), choice("light_style"), choice("segment_colors"), choice("uv_style"), choice("language")] },
      { type: "grid", name: "", schema: [
        { name: "light_hide_below", selector: { number: { min: 0, max: 100000, step: 1, mode: "box", unit_of_measurement: "lx" } } },
        { name: "uv_hide_below", selector: { number: { min: 0, max: 11, step: 1, mode: "box" } } },
        { name: "accent_color", selector: { color_rgb: {} } },
        { name: "show_header", selector: { boolean: {} } },
      ] },
      texts("sky", "mdi:weather-partly-cloudy"), texts("horizon", "mdi:moon-waning-crescent"), texts("light", "mdi:brightness-6"), texts("uv", "mdi:sunglasses"), texts("alert", "mdi:alert-outline"),
      { type: "expandable", title: L._loc, icon: "mdi:map-marker-outline", schema: [
        { type: "grid", name: "", schema: [
          { name: "latitude", selector: { number: { min: -90, max: 90, step: "any", mode: "box" } } },
          { name: "longitude", selector: { number: { min: -180, max: 180, step: "any", mode: "box" } } },
        ] },
        { name: "time_zone", selector: { text: {} } },
      ] },
    ];
  }

  class MaiHaSolarCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => { e.stopPropagation(); this._changed(e.detail.value); });
        this.append(this._form);
      }
      if (lang !== this._lang) {
        const L = EDITOR[lang], T = TEXTS[lang];
        this._lang = lang;
        this._form.schema = editorSchema(L, T);
        this._form.computeLabel = (s) => L[s.name] || (T[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (T[s.name] ? `${L._default}: ${T[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, texts: data.texts || {}, accent_color: toRgb(data.accent_color) };
    }

    /* Keep the YAML short: drop empty fields and defaults */
    _changed(value) {
      const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined));
      const config = keep({ ...value, accent_color: toHex(value.accent_color), texts: keep(value.texts || {}) });
      if (!Object.keys(config.texts).length) delete config.texts;
      for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
      this._config = config;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      this._render();
    }
  }

  MaiHaSolarCard.lib = LIB.solar = { CARD, TEXTS, TEXT_GROUPS, OPTIONS, FIELDS, DEFAULTS, elevation, sun, moon, moonPhase, sunWindow, clearSky, steady, sunDay, uvBand, lightState, zonePos, uvAlert, inkOn, isBelow };

  if (!customElements.get(TAG)) {
    /* The line about tomorrow, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, turning(MaiHaSolarCard, "sun", { edge: 16, ahead: true, plain: ({ _config: c }) => c.chart !== "horizon" || c.horizon_style === "plain" }));
    customElements.define(`${TAG}-editor`, signed(MaiHaSolarCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/solar/README.md",
    });
  }
}

/*
 * Elements - Moon
 * Moon horizon, month of moons and rare sky events for Home Assistant,
 * calculated from the Home Assistant location.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-lunar-card";

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("lunar");

  const keys = (test) => Object.keys(TEXTS.en).filter((k) => test.test(k));
  const TEXT_GROUPS = {
    moon: keys(/^(moon|detail|lit|field|dark|age|month|cloud)/),
    events: keys(/^(bar|ev|wiki)_/),
    scenes: keys(/^(lunar|solar|super|blue|black|harvest|shine|meteor|pair|occ|aurora|iss|season)_/),
    words: keys(/^(label|planet|shower|dir|points)/),
  };

  const OPTIONS = {
    language: LANGUAGES,
    month_style: ["strip", "week", "phases"],
    event_view: ["replace", "stack"],
    motion: ["calm", "full", "still"],
  };
  const MODES = ["both", "diagram", "effect", "off"];
  const FIELDS = ["moonrise", "moonset", "dark", "highest", "elevation", "azimuth", "distance", "age", "new", "full", "sunset", "sunrise", "clouds"];
  const DEFAULTS = {
    language: "auto", show_header: true, horizon: true, month: true, month_style: "strip", fields: ["moonrise", "moonset", "dark"], field_icons: false,
    event_bar: true, wiki: true, event_days: 10, diagram_days: 3, event_view: "replace", event_color: "event", motion: "calm", preview_event: "none",
    clouds: true, aurora_from: 0, forecast: true, forecast_days: 7,
  };

  /* ------------------------------------------------------------------ */
  /* Sky math. Everything is calculated here, for any place and date      */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180, DAY = 864e5, HOUR = 36e5, MIN = 6e4, HORIZON = -0.833;
  const AU = 149597870.7, EARTH = 6378.137, MOON_R = 1737.4;
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
  const mod = (d) => ((d % 360) + 360) % 360;
  /* Centuries from J2000. Positions use terrestrial time, 69 s ahead of UTC in these years. */
  const centuries = (ms, ahead = 69200) => ((ms + ahead) / DAY + 2440587.5 - 2451545) / 36525;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const angle = (a, b) => Math.acos(clamp(dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b)), -1, 1)) / RAD;

  /* Moon (Meeus, Astronomical Algorithms, chapter 47), main terms: D, M, M', F, longitude, distance */
  const MOON_L = [0, 0, 1, 0, 6288774, -20905355, 2, 0, -1, 0, 1274027, -3699111, 2, 0, 0, 0, 658314, -2955968, 0, 0, 2, 0, 213618, -569925,
    0, 1, 0, 0, -185116, 48888, 0, 0, 0, 2, -114332, -3149, 2, 0, -2, 0, 58793, 246158, 2, -1, -1, 0, 57066, -152138, 2, 0, 1, 0, 53322, -170733,
    2, -1, 0, 0, 45758, -204586, 0, 1, -1, 0, -40923, -129620, 1, 0, 0, 0, -34720, 108743, 0, 1, 1, 0, -30383, 104755, 2, 0, 0, -2, 15327, 10321,
    0, 0, 1, 2, -12528, 0, 0, 0, 1, -2, 10980, 79661, 4, 0, -1, 0, 10675, -34782, 0, 0, 3, 0, 10034, -23210, 4, 0, -2, 0, 8548, -21636,
    2, 1, -1, 0, -7888, 24208, 2, 1, 0, 0, -6766, 30824, 1, 0, -1, 0, -5163, -8379, 1, 1, 0, 0, 4987, -16675, 2, -1, 1, 0, 4036, -12831,
    2, 0, 2, 0, 3994, -10445, 4, 0, 0, 0, 3861, -11650, 2, 0, -3, 0, 3665, 14403, 0, 1, -2, 0, -2689, -7003, 2, 0, -1, 2, -2602, 0,
    2, -1, -2, 0, 2390, 10056, 1, 0, 1, 0, -2348, 6322, 2, -2, 0, 0, 2236, -9884, 0, 1, 2, 0, -2120, 5751, 0, 2, 0, 0, -2069, 0,
    2, -2, -1, 0, 2048, -4950, 2, 0, 1, -2, -1773, 4130, 2, 0, 0, 2, -1595, 0, 4, -1, -1, 0, 1215, -3958, 0, 0, 2, 2, -1110, 0,
    3, 0, -1, 0, -892, 3258, 2, 1, 1, 0, -810, 2616, 4, -1, -2, 0, 759, -1897, 0, 2, -1, 0, -713, -2117, 2, 2, -1, 0, -700, 2354,
    2, 1, -2, 0, 691, 0, 2, -1, 0, -2, 596, 0, 4, 0, 1, 0, 549, -1423, 0, 0, 4, 0, 537, -1117, 4, -1, 0, 0, 520, -1571,
    1, 0, -2, 0, -487, -1739, 2, 1, 0, -2, -399, 0, 0, 0, 2, -2, -381, -4421, 1, 1, 1, 0, 351, 0, 2, 0, -1, -2, 0, 8752];
  /* D, M, M', F, latitude */
  const MOON_B = [0, 0, 0, 1, 5128122, 0, 0, 1, 1, 280602, 0, 0, 1, -1, 277693, 2, 0, 0, -1, 173237, 2, 0, -1, 1, 55413, 2, 0, -1, -1, 46271,
    2, 0, 0, 1, 32573, 0, 0, 2, 1, 17198, 2, 0, 1, -1, 9266, 0, 0, 2, -1, 8822, 2, -1, 0, -1, 8216, 2, 0, -2, -1, 4324, 2, 0, 1, 1, 4200,
    2, 1, 0, -1, -3359, 2, -1, -1, 1, 2463, 2, -1, 0, 1, 2211, 2, -1, -1, -1, 2065, 0, 1, -1, -1, -1870, 4, 0, -1, -1, 1828, 0, 1, 0, 1, -1794,
    0, 0, 0, 3, -1749, 0, 1, -1, 1, -1565, 1, 0, 0, 1, -1491, 0, 1, 1, 1, -1475, 0, 1, 1, -1, -1410, 0, 1, 0, -1, -1344, 1, 0, 0, -1, -1335,
    0, 0, 3, 1, 1107, 4, 0, 0, -1, 1021, 4, 0, -1, 1, 833, 0, 0, 1, -3, 777, 4, 0, -2, 1, 671, 2, 0, 0, -3, 607, 2, 0, 2, -1, 596,
    2, -1, 1, -1, 491, 2, 0, -2, 1, -451, 0, 0, 3, -1, 439, 2, 0, 2, 1, 422, 2, 0, -3, -1, 421, 2, 1, -1, 1, -366, 2, 1, 0, 1, -351];

  function moonGeo(T) {
    const L = 218.3164477 + T * (481267.88123421 - 0.0015786 * T), D = 297.8501921 + T * (445267.1114034 - 0.0018819 * T);
    const M = 357.5291092 + T * (35999.0502909 - 0.0001536 * T), N = 134.9633964 + T * (477198.8675055 + 0.0087414 * T);
    const F = 93.272095 + T * (483202.0175233 - 0.0036539 * T), E = 1 - T * (0.002516 + 0.0000074 * T);
    const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.29 * T, A3 = 313.45 + 481266.484 * T;
    let l = 3958 * sin(A1) + 1962 * sin(L - F) + 318 * sin(A2), r = 0;
    let b = -2235 * sin(L) + 382 * sin(A3) + 175 * (sin(A1 - F) + sin(A1 + F)) + 127 * sin(L - N) - 115 * sin(L + N);
    for (let i = 0; i < MOON_L.length; i += 6) {
      const a = (MOON_L[i] * D + MOON_L[i + 1] * M + MOON_L[i + 2] * N + MOON_L[i + 3] * F) * RAD, e = E ** Math.abs(MOON_L[i + 1]);
      l += MOON_L[i + 4] * e * Math.sin(a);
      r += MOON_L[i + 5] * e * Math.cos(a);
    }
    for (let i = 0; i < MOON_B.length; i += 5) {
      b += MOON_B[i + 4] * E ** Math.abs(MOON_B[i + 1]) * sin(MOON_B[i] * D + MOON_B[i + 1] * M + MOON_B[i + 2] * N + MOON_B[i + 3] * F);
    }
    return { lam: mod(L + l / 1e6), bet: b / 1e6, km: 385000.56 + r / 1000 };
  }

  /* Sun (Meeus, chapter 25) with the largest pulls of the planets and the moon added */
  function sunGeo(T) {
    const L = 280.46646 + T * (36000.76983 + T * 0.0003032), M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T), Q = T + 1;
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const pull = 0.00134 * cos(153.23 + 22518.7541 * Q) + 0.00154 * cos(216.57 + 45037.5082 * Q) + 0.002 * cos(312.69 + 32964.3577 * Q)
      + 0.00179 * sin(297.85 + 445267.1114 * T) + 0.00178 * sin(231.19 + 20.2 * Q) - 0.00098;
    return { lam: mod(L + C - 0.00569 + pull), bet: 0, au: (1.000001018 * (1 - e * e)) / (1 + e * cos(M + C)) };
  }

  /* Ecliptic to an equatorial vector */
  function equator(p, r, T) {
    const ob = 23.4392911 - 0.0130042 * T, x = cos(p.bet) * cos(p.lam), y = cos(p.bet) * sin(p.lam), z = sin(p.bet);
    return [r * x, r * (y * cos(ob) - z * sin(ob)), r * (y * sin(ob) + z * cos(ob))];
  }

  /* Planets from mean orbits (Standish, valid 1800 to 2050): a, e, i, L, perihelion, node, each with its change per century */
  const ORBITS = {
    earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
    venus: [0.72333566, 0.0000039, 0.00677672, -0.00004107, 3.39467605, -0.0007889, 181.9790995, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
    mars: [1.52371034, 0.00001847, 0.0933941, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
    jupiter: [5.202887, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
    saturn: [9.53667594, -0.0012506, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
  };
  const PLANETS = ["venus", "mars", "jupiter", "saturn"];
  function orbit(name, T) {
    const o = ORBITS[name], v = (i) => o[i] + o[i + 1] * T, a = v(0), e = v(2), inc = v(4), per = v(8), node = v(10), M = wrap(v(6) - per);
    let E = M + (e / RAD) * sin(M);
    for (let i = 0; i < 6; i++) E += (M - (E - (e / RAD) * sin(E))) / (1 - e * cos(E));
    const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), w = per - node;
    const p = x * cos(w) - y * sin(w), q = x * sin(w) + y * cos(w);
    return [p * cos(node) - q * sin(node) * cos(inc), p * sin(node) + q * cos(node) * cos(inc), q * sin(inc)];
  }
  function planetGeo(name, T) {
    let d = 1, lag = 0;
    const m = moonGeo(T), k = (0.01215 * m.km) / AU, shift = [k * cos(m.bet) * cos(m.lam - 1.397 * T), k * cos(m.bet) * sin(m.lam - 1.397 * T), k * sin(m.bet)];
    let v;
    for (let i = 0; i < 2; i++) {
      const e = orbit("earth", T - lag), p = orbit(name, T - lag);
      v = p.map((c, j) => c - e[j] + shift[j]);
      d = Math.sqrt(dot(v, v));
      lag = (d * 0.0057755) / 36525;
    }
    /* From the J2000 ecliptic to the ecliptic of the date */
    return { lam: mod(Math.atan2(v[1], v[0]) / RAD + 1.3969713 * T), bet: Math.asin(v[2] / d) / RAD, au: d };
  }

  /* Where a vector (km) appears from the ground: height, compass direction, and the local right and up directions */
  function look(ms, lat, lon, v) {
    const th = 280.46061837 + 360.98564736629 * (centuries(ms, 0) * 36525) + lon;
    const u = Math.atan(0.99664719 * Math.tan(lat * RAD)), rc = EARTH * Math.cos(u), rs = EARTH * 0.99664719 * Math.sin(u);
    const d = [v[0] - rc * cos(th), v[1] - rc * sin(th), v[2] - rs], km = Math.sqrt(dot(d, d)), n = d.map((c) => c / km);
    const zen = [cos(lat) * cos(th), cos(lat) * sin(th), sin(lat)], east = [-sin(th), cos(th), 0], north = [-sin(lat) * cos(th), -sin(lat) * sin(th), cos(lat)];
    const el = Math.asin(clamp(dot(n, zen), -1, 1)) / RAD, az = mod(Math.atan2(dot(n, east), dot(n, north)) / RAD);
    const right = east.map((c, i) => c * cos(az) - north[i] * sin(az)), flat = east.map((c, i) => c * sin(az) + north[i] * cos(az));
    return { el, az, km, n, right, up: zen.map((c, i) => c * cos(el) - flat[i] * sin(el)) };
  }
  /* Offset of b from a on the sky in degrees: right and up as seen from the ground */
  const offset = (a, b) => [dot(b.n, a.right) / RAD, dot(b.n, a.up) / RAD];

  const vectors = (ms) => {
    const T = centuries(ms), m = moonGeo(T), s = sunGeo(T);
    return { T, m, s, mv: equator(m, m.km, T), sv: equator(s, s.au * AU, T) };
  };
  const moonAge = (ms) => { const T = centuries(ms); return mod(moonGeo(T).lam - sunGeo(T).lam); };

  /* Moon from the ground. tilt turns a moon that is lit on the right into the real one, clockwise. */
  function moon(ms, lat, lon) {
    const { m, s, mv, sv } = vectors(ms), a = look(ms, lat, lon, mv), b = look(ms, lat, lon, sv), age = mod(m.lam - s.lam);
    const psi = Math.acos(clamp(cos(m.bet) * cos(age), -1, 1)), i = Math.atan2(s.au * AU * Math.sin(psi), m.km - s.au * AU * Math.cos(psi));
    const [x, y] = offset(a, b), pole = [0, -sin(23.436), cos(23.436)];
    /* face: how far the moon's own north is turned from straight up, clockwise. Its axis points to the pole of the ecliptic within 2°. */
    return { el: a.el, az: a.az, km: m.km, age, lit: (1 + Math.cos(i)) / 2, tilt: Math.atan2(x, y) / RAD - 90, face: Math.atan2(dot(pole, a.right), dot(pole, a.up)) / RAD, sun: b.el };
  }
  const moonEl = (ms, lat, lon) => { const T = centuries(ms), m = moonGeo(T); return look(ms, lat, lon, equator(m, m.km, T)).el; };
  const sunAt = (ms, lat, lon) => { const T = centuries(ms), s = sunGeo(T); return look(ms, lat, lon, equator(s, s.au * AU, T)); };
  const sunEl = (ms, lat, lon) => sunAt(ms, lat, lon).el;

  const MOONS = ["new", "waxing_crescent", "first_quarter", "waxing_gibbous", "full", "waning_gibbous", "last_quarter", "waning_crescent"];
  /* New, full and the quarters only count within about 14 hours of the exact moment */
  const moonPhase = (age) => { const q = Math.round(age / 90); return `moon_${MOONS[Math.abs(age - q * 90) < 7 ? (q * 2) % 8 : Math.floor(age / 90) * 2 + 1]}`; };

  /* ---- searching ---- */
  /* Where f changes sign between a and b */
  function root(f, a, b, n = 24) {
    const s = f(a) > 0;
    for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) > 0 === s) a = m; else b = m; }
    return (a + b) / 2;
  }
  /* Every sign change from a to b: { t, up } */
  function changes(f, a, b, step) {
    const out = [];
    let p = f(a);
    for (let t = a; t < b; t += step) {
      const e = Math.min(b, t + step), q = f(e);
      if (p > 0 !== q > 0) out.push({ t: root(f, t, e), up: q > 0 });
      p = q;
    }
    return out;
  }
  function lowest(f, a, b, n = 40) {
    for (let i = 0; i < n; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (f(p) < f(q)) b = q; else a = p; }
    return (a + b) / 2;
  }

  /* New (0) and full (180) moons between two times */
  function phases(a, b, target) {
    const out = [];
    let t = a + (mod(target - moonAge(a)) / 12.190749) * DAY - 2 * DAY;
    for (; t < b + 3 * DAY; t += 29.530588 * DAY) {
      let p = t;
      for (let i = 0; i < 6; i++) p += (wrap(target - moonAge(p)) / 12.19) * DAY;
      if (p >= a && p <= b && !(out.length && p - out[out.length - 1] < DAY)) out.push(p);
      t = p;
    }
    return out;
  }

  /* The night nearest to a time, from solar noon to solar noon */
  function night(ms, lat, lon) {
    let mid = ms;
    for (let i = 0; i < 2; i++) {
      const T = centuries(mid), v = equator(sunGeo(T), 1, T), ha = 280.46061837 + 360.98564736629 * (centuries(mid, 0) * 36525) + lon - Math.atan2(v[1], v[0]) / RAD;
      mid -= wrap(ha - 180) * 239345;
    }
    const start = mid - DAY / 2, end = mid + DAY / 2, at = (level, up) => {
      const f = (t) => sunEl(t, lat, lon) - level, a = up ? mid : start, b = up ? end : mid;
      return f(a) > 0 === f(b) > 0 ? null : root(f, a, b);
    };
    return { start, mid, end, set: at(HORIZON, 0), rise: at(HORIZON, 1), dusk: at(-6, 0), dawn: at(-6, 1), dark: at(-18, 0), light: at(-18, 1), low: sunEl(mid, lat, lon) };
  }
  const moonTimes = (a, b, lat, lon) => changes((t) => moonEl(t, lat, lon) - HORIZON, a, b, 15 * MIN);
  /* Moonrise nearest to a time, and the moonset after it */
  function moonNight(t, lat, lon) {
    const list = moonTimes(t - 15 * HOUR, t + 32 * HOUR, lat, lon), rise = list.filter((q) => q.up).sort((p, q) => Math.abs(p.t - t) - Math.abs(q.t - t))[0];
    if (!rise) return null;
    const set = list.find((q) => !q.up && q.t > rise.t);
    return { rise: rise.t, set: set ? set.t : rise.t + 12 * HOUR };
  }
  /* First stretch with the sun more than 18° down and no moon, that is not over yet */
  function darkSky(now, lat, lon) {
    const f = (t) => (sunEl(t, lat, lon) < -18 && moonEl(t, lat, lon) < HORIZON ? 1 : -1);
    const list = changes(f, now - 14 * HOUR, now + 26 * HOUR, 10 * MIN);
    for (let i = 0; i < list.length; i++) {
      if (!list[i].up) continue;
      const end = list[i + 1] ? list[i + 1].t : null;
      if (end && end > now && end - list[i].t > 15 * MIN) return { start: list[i].t, end };
    }
    return null;
  }

  /* Radiation on a flat surface under a cloudless sky, in W/m² (Haurwitz) */
  function clearSky(el) {
    const s = sin(el);
    return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0;
  }

  /* ---- time zones ---- */
  function parts(ms, tz) {
    const p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(ms).forEach((x) => (p[x.type] = +x.value));
    return p;
  }
  function tzOffset(ms, tz) {
    const p = parts(ms, tz);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }
  const dayNumber = (ms, tz) => Math.floor((ms + tzOffset(ms, tz)) / DAY);
  /* A wall clock time as a timestamp */
  function wallTime(y, m, d, h, tz) {
    const local = Date.UTC(y, m - 1, d, h), guess = local - tzOffset(local, tz);
    return local - tzOffset(guess, tz);
  }

  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  /* ---- eclipses ---- */
  /* Earth's shadow from the ground: where it is and how big, in moon radii */
  function shadow(ms, lat, lon) {
    const { m, s, mv, sv } = vectors(ms), k = m.km / (s.au * AU), a = look(ms, lat, lon, mv), b = look(ms, lat, lon, sv.map((c) => -c * k));
    const [x, y] = offset(a, b), r = Math.asin(MOON_R / a.km) / RAD;
    return { x: x / r, y: y / r };
  }
  function lunarEclipse(full) {
    if (Math.abs(moonGeo(centuries(full)).bet) > 1.6) return null;
    const sep = (t) => { const { mv, sv } = vectors(t); return angle(mv, sv.map((c) => -c)); };
    const max = lowest(sep, full - 3 * HOUR, full + 3 * HOUR), { m, s } = vectors(max);
    const par = Math.asin(EARTH / m.km) / RAD, r = Math.asin(MOON_R / m.km) / RAD, sr = 0.266564 / s.au;
    const umbra = 1.01 * par + 0.002443 - sr, pen = 1.01 * par + 0.002443 + sr, low = sep(max), mag = (umbra + r - low) / (2 * r);
    if (mag < 0.01) return null;
    const pass = (level) => (low >= level ? [null, null] : [root((t) => sep(t) - level, max - 5 * HOUR, max), root((t) => sep(t) - level, max, max + 5 * HOUR)]);
    const [p1, p4] = pass(pen + r), [u1, u4] = pass(umbra + r), [u2, u3] = pass(umbra - r);
    return { max, mag, p1, p4, u1, u4, u2, u3, umbra: umbra / r, pen: pen / r, low: (low / r) * (m.bet > 0 ? 1 : -1), sep: (t) => sep(t) / r };
  }
  /* Share of the sun covered: distance and moon size in sun radii */
  function cover(s, k) {
    if (s >= 1 + k) return 0;
    if (s <= Math.abs(k - 1)) return k >= 1 ? 1 : k * k;
    const a = Math.acos((s * s + 1 - k * k) / (2 * s)), b = Math.acos((s * s + k * k - 1) / (2 * s * k));
    return (a - Math.sin(2 * a) / 2 + k * k * (b - Math.sin(2 * b) / 2)) / Math.PI;
  }
  /* Moon in front of the sun from the ground, in sun radii */
  function bite(ms, lat, lon) {
    const { s, mv, sv } = vectors(ms), a = look(ms, lat, lon, sv), b = look(ms, lat, lon, mv), r = 0.266564 / s.au, [x, y] = offset(a, b);
    const k = Math.asin(MOON_R / b.km) / RAD / r, d = angle(a.n, b.n) / r;
    return { x: x / r, y: y / r, k, d, el: a.el, covered: cover(d, k) };
  }
  function solarEclipse(fresh, lat, lon) {
    if (Math.abs(moonGeo(centuries(fresh)).bet) > 1.7) return null;
    const gap = (t) => { const b = bite(t, lat, lon); return b.d - 1 - b.k; };
    const mid = lowest(gap, fresh - 4 * HOUR, fresh + 4 * HOUR);
    if (gap(mid) >= 0) return null;
    let start = root(gap, mid - 3 * HOUR, mid), end = root(gap, mid, mid + 3 * HOUR), max = null, best = 0;
    const seen = [];
    for (let t = start; t <= end; t += MIN) {
      const b = bite(t, lat, lon);
      if (b.el < HORIZON) continue;
      seen.push(t);
      if (b.covered > best) { best = b.covered; max = t; }
    }
    if (best < 0.01) return null;
    start = Math.max(start, seen[0]); end = Math.min(end, seen[seen.length - 1] + MIN);
    return { start, end, max, covered: best };
  }

  /* ---- meteor showers: solar longitude of the peak (J2000), rate, how fast it fades, radiant ----
     From the International Meteor Organization calendar for 2027, table 5 */
  const SHOWERS = [
    ["quadrantids", 283.15, 80, 2.2, 230, 49], ["lyrids", 32.32, 18, 0.25, 271, 34], ["eta_aquariids", 45.5, 50, 0.08, 338, -1],
    ["perseids", 140, 100, 0.3, 48, 58], ["orionids", 208, 20, 0.12, 95, 16], ["leonids", 235.27, 15, 0.4, 152, 22], ["geminids", 262.2, 150, 0.5, 112, 33],
  ];
  const sunLon = (ms) => { const T = centuries(ms); return mod(sunGeo(T).lam - 1.3969713 * T); };
  /* When the sun reaches a longitude, for the first time after `from` */
  function sunReaches(lam, from, f = sunLon) {
    let t = from + (mod(lam - f(from)) / 0.98565) * DAY;
    for (let i = 0; i < 6; i++) t += (wrap(lam - f(t)) / 0.98565) * DAY;
    return t;
  }
  function meteorNight(shower, peak, lat, lon) {
    const [, , zhr, fade, ra, dec] = shower, v = [cos(dec) * cos(ra) * 1e12, cos(dec) * sin(ra) * 1e12, sin(dec) * 1e12];
    /* Meteors per hour you can hope for: height of the radiant, distance from the peak, moonlight and twilight */
    const rate = (t) => {
      const s = sunEl(t, lat, lon);
      if (s > -9) return 0;
      const m = moon(t, lat, lon), glare = m.el > 0 ? m.lit ** 1.4 * clamp(0.35 + sin(m.el)) : 0;
      return zhr * 10 ** ((-fade * Math.abs(t - peak)) / DAY) * Math.max(0, sin(look(t, lat, lon, v).el)) * (1 - 0.75 * glare) * clamp((-s - 9) / 7);
    };
    let best = 0, max = peak;
    for (let t = Math.floor((peak - 1.5 * DAY) / HOUR) * HOUR; t < peak + 1.5 * DAY; t += 30 * MIN) { const r = rate(t); if (r > best) { best = r; max = t; } }
    if (best < 5) return null;
    const n = night(max, lat, lon);
    let start = max, end = max;
    while (max - start < 8 * HOUR && rate(start - 15 * MIN) > best * 0.72) start -= 15 * MIN;
    while (end - max < 8 * HOUR && rate(end + 15 * MIN) > best * 0.72) end += 15 * MIN;
    const m = moon(max, lat, lon);
    return { max, start, end: Math.max(end, start + 30 * MIN), best, lit: m.lit, up: m.el > 0, night: n, rate };
  }

  /* ------------------------------------------------------------------ */
  /* Finding the events                                                  */
  /* ------------------------------------------------------------------ */
  const EVENTS = ["lunar", "solar", "super", "blue", "black", "harvest", "shine", "meteor", "pair", "occ", "aurora", "iss", "season"];
  /* Which one wins when two fall together, how many days ahead it may be announced, and its color */
  const RANK = { solar: 13, lunar: 12, aurora: 11, occ: 10, iss: 9, super: 8, blue: 7, pair: 6, harvest: 5, meteor: 4, black: 3, season: 2, shine: 1 };
  const AHEAD = { shine: 1, iss: 0.5, aurora: 0 };

  function findEvents(a, b, lat, lon, tz, only = EVENTS) {
    const out = [], want = (id) => only.includes(id), add = (id, e) => { if (e.end >= a && e.start <= b) out.push({ id, uid: `${id}-${Math.round(e.t / HOUR)}`, ...e }); };
    const fulls = phases(a - 34 * DAY, b + 34 * DAY, 180), news = phases(a - 34 * DAY, b + 34 * DAY, 0), month = (t) => { const p = parts(t, tz); return p.year * 12 + p.month; };

    if (want("lunar")) for (const f of fulls) {
      if (f < a - DAY || f > b + DAY) continue;
      const e = lunarEclipse(f);
      if (!e) continue;
      const seen = [];
      for (let t = e.u1; t <= e.u4; t += 2 * MIN) if (moonEl(t, lat, lon) > HORIZON) seen.push(t);
      if (seen.length > 5) add("lunar", { ...e, t: e.max, start: seen[0], end: seen[seen.length - 1], total: e.mag >= 1 });
    }
    if (want("solar")) for (const n of news) {
      if (n < a - DAY || n > b + DAY) continue;
      const e = solarEclipse(n, lat, lon);
      if (e) add("solar", { ...e, t: e.max });
    }
    fulls.forEach((f, i) => {
      if (f < a - DAY || f > b + DAY) return;
      const km = moonGeo(centuries(f)).km, blue = i && month(f) === month(fulls[i - 1]);
      const near = want("super") && km < 360000, harvest = want("harvest") && isHarvest(f, lat);
      if (!near && !harvest && !(blue && want("blue"))) return;
      const m = moonNight(f, lat, lon);
      if (!m) return;
      const e = { t: f, start: m.rise, end: m.set, rise: m.rise, km, face: moon(m.rise + HOUR, lat, lon).face };
      if (near) add("super", { ...e, far: farthestFull(f) });
      if (blue && want("blue")) add("blue", { ...e, first: fulls[i - 1] });
      if (harvest) {
        const evenings = [];
        for (let d = -3; d <= 2; d++) { const q = moonNight(m.rise + d * DAY, lat, lon); if (q) evenings.push({ rise: q.rise, set: night(q.rise + 3 * HOUR, lat, lon).set, lit: moon(q.rise, lat, lon) }); }
        add("harvest", { ...e, evenings });
      }
    });
    if (want("black")) news.forEach((n, i) => {
      if (!i || month(n) !== month(news[i - 1])) return;
      const q = night(n, lat, lon);
      add("black", { t: n, start: q.dark || q.dusk || q.mid - 2 * HOUR, end: q.light || q.dawn || q.mid + 2 * HOUR });
    });
    if (want("shine")) for (const n of news) for (const side of [-1, 1]) {
      /* Two to four days from new moon, with a thin crescent up in twilight */
      let best = null;
      for (let d = 1; d <= 4 && !best; d++) {
        const q = night(n + side * d * DAY - (side < 0 ? DAY / 2 : 0), lat, lon), t = side > 0 ? q.dusk : q.dawn;
        if (!t || (t - n) * side < 1.2 * DAY) continue;
        const m = moon(t, lat, lon);
        if (m.el > 6 && m.lit < 0.16) best = { t, start: side > 0 ? t - 20 * MIN : t - 70 * MIN, end: side > 0 ? t + 70 * MIN : t + 20 * MIN, evening: side > 0, az: m.az, lit: m.lit, tilt: m.tilt, face: m.face };
      }
      if (best) add("shine", best);
    }
    if (want("meteor")) for (const s of SHOWERS) {
      for (let p = sunReaches(s[1], a - 3 * DAY); p <= b + 2 * DAY; p = sunReaches(s[1], p + 300 * DAY)) {
        const e = meteorNight(s, p, lat, lon);
        if (e) add("meteor", { ...e, t: e.max, shower: s[0], radiant: [s[4], s[5]] });
      }
    }
    if (want("season")) for (let q = 0; q < 4; q++) {
      /* With nutation, which shifts the moment by up to seven minutes */
      const lam = (x) => { const T = centuries(x); return mod(sunGeo(T).lam - 0.00478 * sin(125.04 - 1934.136 * T)); };
      for (let t = sunReaches(q * 90, a - 2 * DAY, lam); t <= b + DAY; t = sunReaches(q * 90, t + 300 * DAY, lam)) {
        const p = parts(t, tz), from = wallTime(p.year, p.month, p.day, 0, tz);
        add("season", { t, start: from, end: from + DAY - MIN, quarter: q, allDay: true });
      }
    }
    if (want("pair")) pairs(a, b, lat, lon).forEach((e) => add("pair", e));
    if (want("occ")) hidden(a, b, lat, lon).forEach((e) => add("occ", e));
    return out.sort((p, q) => p.start - q.start);
  }

  /* The full moon closest to the start of autumn */
  function isHarvest(f, lat) {
    const target = lat >= 0 ? 180 : 0, off = wrap(sunGeo(centuries(f)).lam - target);
    return Math.abs(off) <= 14.8 && Math.abs(off) <= Math.abs(wrap(sunGeo(centuries(f + (off < 0 ? 1 : -1) * 29.53 * DAY)).lam - target));
  }
  /* The most distant full moon within seven months */
  function farthestFull(f) {
    return phases(f - 210 * DAY, f + 210 * DAY, 180).map((t) => ({ t, km: moonGeo(centuries(t)).km })).sort((p, q) => q.km - p.km)[0];
  }

  /* ---- Wikipedia: page name and code of Wikipedia's own short address, https://w.wiki/code ---- */
  const WIKI = {
    lunar: { en: ["Lunar eclipse", "3kM8"], it: ["Eclissi lunare", "7tzJ"] },
    solar: { en: ["Solar eclipse", "3ikQ"], it: ["Eclissi solare", "3NSij"] },
    super: { en: ["Supermoon", "3NSZz"], it: ["Superluna", "3NSin"] },
    blue: { en: ["Blue moon", "3NSaQ"], it: ["Luna blu", "3NSio"] },
    black: { en: ["New moon", "AVdN"], it: ["Novilunio", "3NSit"] },
    harvest: { en: ["Harvest moon", "3NSaT"] },
    shine: { en: ["Earthlight", "3NSaX"], it: ["Luce cinerea", "3NSix"] },
    quadrantids: { en: ["Quadrantids", "3NSab"], it: ["Quadrantidi", "3NSi$"] },
    lyrids: { en: ["Lyrids", "3NSae"], it: ["Liridi", "3NSmu"] },
    eta_aquariids: { en: ["Eta Aquariids", "9x6M"], it: ["Eta Aquaridi", "3NSmx"] },
    perseids: { en: ["Perseids", "LQx"], it: ["Perseidi", "3K9jD"] },
    orionids: { en: ["Orionids", "3NSfR"], it: ["Orionidi", "3NSn2"] },
    leonids: { en: ["Leonids", "3NSfV"], it: ["Leonidi", "3NSn4"] },
    geminids: { en: ["Geminids", "AtSP"], it: ["Geminidi", "3NSn8"] },
    pair: { en: ["Conjunction", "8SCT"], it: ["Congiunzione", "3NSn9"] },
    occ: { en: ["Occultation", "3NSfc"], it: ["Occultazione", "3NSnB"] },
    aurora: { en: ["Aurora", "3ice"], it: ["Aurora polare", "CDUP"] },
    iss: { en: ["International Space Station", "tTY"], it: ["Stazione spaziale internazionale", "AUDG"] },
    season0: { en: ["March equinox", "76AY"], it: ["Equinozio", "3NSpy"] },
    season1: { en: ["June solstice", "439j"], it: ["Solstizio", "3NSp$"] },
    season2: { en: ["September equinox", "76AZ"], it: ["Equinozio", "3NSpy"] },
    season3: { en: ["December solstice", "6fve"], it: ["Solstizio", "3NSp$"] },
    "solar 2027-08-02": { en: ["Solar eclipse of August 2, 2027", "TYw7"], it: ["Eclissi solare del 2 agosto 2027", "3NSwa"] },
    "lunar 2028-01-12": { en: ["January 2028 lunar eclipse", "3NSqG"] },
    "solar 2028-01-26": { en: ["Solar eclipse of January 26, 2028", "3NSq3"], it: ["Eclissi solare del 26 gennaio 2028", "3NSwc"] },
    "lunar 2028-07-06": { en: ["July 2028 lunar eclipse", "3NStZ"] },
    "lunar 2028-12-31": { en: ["December 2028 lunar eclipse", "3NStd"] },
    "solar 2029-06-12": { en: ["Solar eclipse of June 12, 2029", "3NSq4"], it: ["Eclissi solare del 12 giugno 2029", "3NSwe"] },
    "lunar 2029-06-26": { en: ["June 2029 lunar eclipse", "3NStg"] },
    "lunar 2029-12-20": { en: ["December 2029 lunar eclipse", "3NStk"] },
    "solar 2030-06-01": { en: ["Solar eclipse of June 1, 2030", "3NSq7"], it: ["Eclissi solare del 1º giugno 2030", "3NSwi"] },
    "lunar 2030-06-15": { en: ["June 2030 lunar eclipse", "3NStm"] },
    "lunar 2032-10-18": { en: ["October 2032 lunar eclipse", "3NStn"] },
    "solar 2033-03-30": { en: ["Solar eclipse of March 30, 2033", "3NSqA"], it: ["Eclissi solare del 30 marzo 2033", "3NSwk"] },
    "lunar 2033-04-14": { en: ["April 2033 lunar eclipse", "3NStp"] },
    "solar 2034-03-20": { en: ["Solar eclipse of March 20, 2034", "3NSqD"], it: ["Eclissi solare del 20 marzo 2034", "3NSwm"] },
    "lunar 2034-09-28": { en: ["September 2034 lunar eclipse", "3NSts"] },
    "lunar 2035-08-19": { en: ["August 2035 lunar eclipse", "3NStu"] },
    "lunar 2036-02-11": { en: ["February 2036 lunar eclipse", "3NSty"] },
    "lunar 2036-08-07": { en: ["August 2036 lunar eclipse", "3NSwY"] },
    "solar 2036-08-21": { en: ["Solar eclipse of August 21, 2036", "3NSqF"], it: ["Eclissi solare del 21 agosto 2036", "3NSwo"] },
  };
  /* The page of an event. Eclipses have one for their exact date. Without a page in your language, the English one. */
  function wikiPage(e, lang) {
    const exact = WIKI[`${e.id} ${new Date(e.max || 0).toISOString().slice(0, 10)}`] || {}, any = WIKI[e.id === "meteor" ? e.shower : e.id === "season" ? `season${e.quarter}` : e.id] || {};
    const own = exact[lang] || any[lang], hit = own || exact.en || any.en;
    return hit ? { page: own ? hit[0] : `${hit[0]} (EN)`, short: `w.wiki/${hit[1]}`, url: `https://w.wiki/${hit[1]}` } : null;
  }

  /* Two planets less than a degree apart, when you can see both */
  function pairs(a, b, lat, lon) {
    const out = [], days = [];
    for (let t = a - 3 * DAY; t <= b + 3 * DAY; t += DAY) { const T = centuries(t); days.push(PLANETS.map((n) => planetGeo(n, T))); }
    const apart = (p, q) => angle([cos(p.bet) * cos(p.lam), cos(p.bet) * sin(p.lam), sin(p.bet)], [cos(q.bet) * cos(q.lam), cos(q.bet) * sin(q.lam), sin(q.bet)]);
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) for (let d = 1; d < days.length - 1; d++) {
      const s = [-1, 0, 1].map((k) => apart(days[d + k][i], days[d + k][j]));
      if (s[1] > 2 || s[1] > s[0] || s[1] >= s[2]) continue;
      const f = (t) => { const T = centuries(t); return apart(planetGeo(PLANETS[i], T), planetGeo(PLANETS[j], T)); };
      const t0 = a - 3 * DAY + d * DAY, t = lowest(f, t0 - DAY, t0 + DAY, 24);
      if (f(t) > 1) continue;
      const e = seenPair(PLANETS[i], PLANETS[j], t, lat, lon);
      if (e) out.push({ ...e, sep: f(e.t), apart: f });
    }
    return out;
  }
  function seenPair(p, q, t, lat, lon) {
    const at = (n, x) => { const T = centuries(x), g = planetGeo(n, T); return look(x, lat, lon, equator(g, g.au * AU, T)); };
    const ok = (x) => sunEl(x, lat, lon) < -4 && at(p, x).el > 2.5 && at(q, x).el > 2.5;
    let near = null;
    for (let d = 0; d <= 30 * HOUR && near === null; d += 10 * MIN) near = ok(t + d) ? t + d : ok(t - d) ? t - d : null;
    if (near === null) return null;
    let start = near, end = near;
    while (near - start < 12 * HOUR && ok(start - 5 * MIN)) start -= 5 * MIN;
    while (end - near < 12 * HOUR && ok(end + 5 * MIN)) end += 5 * MIN;
    /* A few minutes in bright twilight are not worth an announcement */
    if (end - start < 15 * MIN) return null;
    const mid = night(near, lat, lon).mid, evening = Math.abs(start - mid) > Math.abs(end - mid), best = evening ? Math.min(end, start + 20 * MIN) : Math.max(start, end - 20 * MIN);
    const A = at(p, best);
    return { t: best, start, end, evening, planets: [p, q], az: A.az };
  }

  /* The moon passing in front of a planet. Only Venus is bright enough for daylight. */
  function hidden(a, b, lat, lon) {
    const out = [];
    for (const n of PLANETS) {
      const gap = (t) => { const T = centuries(t); return wrap(moonGeo(T).lam - planetGeo(n, T).lam); };
      for (const c of changes(gap, a - DAY, b + DAY, DAY / 2)) {
        if (!c.up || Math.abs(gap(c.t)) > 5) continue;
        const T = centuries(c.t);
        if (Math.abs(moonGeo(T).bet - planetGeo(n, T).bet) > 1.6) continue;
        const rel = (t) => {
          const Q = centuries(t), m = moonGeo(Q), g = planetGeo(n, Q), A = look(t, lat, lon, equator(m, m.km, Q)), B = look(t, lat, lon, equator(g, g.au * AU, Q));
          const r = Math.asin(MOON_R / A.km) / RAD, [x, y] = offset(A, B);
          return { x: x / r, y: y / r, d: angle(A.n, B.n) / r, el: A.el };
        };
        const f = (t) => rel(t).d - 1, mid = lowest(f, c.t - 3.5 * HOUR, c.t + 3.5 * HOUR);
        if (f(mid) >= 0) continue;
        const start = root(f, mid - 2 * HOUR, mid), end = root(f, mid, mid + 2 * HOUR), clear = (t) => rel(t).el > 3 && (n === "venus" || sunEl(t, lat, lon) < -3);
        if (!clear(start) && !clear(end)) continue;
        const m = moon(mid, lat, lon);
        out.push({ t: start, start, end, planet: n, lit: m.lit, tilt: m.tilt, face: m.face, in: rel(start), out: rel(end), day: m.sun > -3 });
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* Colors                                                              */
  /* ------------------------------------------------------------------ */
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c)},${clamp(a).toFixed(3)})`;
  /* White or near-black, whichever reads better on a color */
  function inkOn(c) {
    const [r, g, b] = hex(c).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#14162b";
  }
  /* Any CSS color as hex. Unknown colors fall back. */
  function toHexColor(c, fallback) {
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = fallback;
    g.fillStyle = Array.isArray(c) ? `rgb(${c.join(",")})` : c;
    return /^#/.test(g.fillStyle) ? g.fillStyle : fallback;
  }
  const COLORS = {
    lunar: "#b5472c", solar: "#ffd45e", super: "#f3e4ba", blue: "#3b78c9", black: "#04050f", harvest: "#eb9b45", shine: "#5b73b3",
    meteor: "#6456c4", pair: "#f79b6d", occ: "#a9d6f4", aurora: "#41d391", iss: "#ffd86b", season: "#86c98f",
  };
  /* Any icon Home Assistant knows can replace these, also from custom icon sets */
  const ICONS = {
    lunar: "mdi:moon-waning-gibbous", solar: "mdi:weather-sunny", super: "mdi:moon-full", blue: "mdi:circle-double", black: "mdi:moon-new", harvest: "mdi:barley", shine: "mdi:moon-waxing-crescent",
    meteor: "mdi:star-shooting", pair: "mdi:creation", occ: "mdi:telescope", aurora: "mdi:aurora", iss: "mdi:space-station", season: "mdi:sun-angle",
    moonrise: "mdi:weather-moonset-up", moonset: "mdi:weather-moonset-down", dark: "mdi:weather-night", highest: "mdi:arrow-collapse-up", elevation: "mdi:angle-acute", azimuth: "mdi:compass-outline",
    distance: "mdi:map-marker-distance", age: "mdi:calendar-clock", new: "mdi:moon-new", full: "mdi:moon-full", sunset: "mdi:weather-sunset-down", sunrise: "mdi:weather-sunset-up", clouds: "mdi:weather-partly-cloudy", wiki: "mdi:wikipedia",
  };
  const GROUND = "#10132e", N1 = "#0c1130", N2 = "#242c66", PLANET = { venus: "#fff4cf", mars: "#ff8a5a", jupiter: "#ffdfb0", saturn: "#f1d38f" };

  /* Sky color at the top and at the horizon, by sun height */
  const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"],
    [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
  function skyColors(el) {
    let i = SKY.findIndex((k) => el < k[0]);
    if (i < 0) i = SKY.length - 1;
    const a = SKY[Math.max(0, i - 1)], b = SKY[i], k = a === b ? 0 : (el - a[0]) / (b[0] - a[0]);
    return { top: mix(a[1], b[1], k), low: mix(a[2], b[2], k) };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing kit                                                         */
  /* Scenes are drawn in a space 340 wide and 226 high. On wider cards    */
  /* the background goes on to L and R, on taller ones up to T.           */
  /* ------------------------------------------------------------------ */
  const W = 340, H = 226, TAU = Math.PI * 2, PI = Math.PI;
  let L = 0, R = W, T = 0, FONT = "sans-serif", SMALL = 11;
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const loop = (t, d) => (((t % d) + d) % d) / d;
  const ping = (t, d) => { const p = loop(t, d) * 2; return p < 1 ? p : 2 - p; };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const fillBg = (g, a, b) => { const q = g.createLinearGradient(0, T, 0, H); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(L, T, R - L, H - T); };
  const disc = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const ring = (g, x, y, r, c, w = 1.5, d = []) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d); g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.stroke(); g.setLineDash([]); };
  const trace = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  const line = (g, p, c, w = 1.5, d = []) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash(d); trace(g, p); g.stroke(); g.setLineDash([]); };
  const glow = (g, x, y, r, c, a) => {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, rgba(c, a)); q.addColorStop(0.35, rgba(c, a * 0.42)); q.addColorStop(1, rgba(c, 0));
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  /* Rounded box. Older tablets have no roundRect, there the corners stay square */
  const box = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); };
  const setFont = (g, z, w) => { g.font = `${w || 400} ${Math.max(z, SMALL)}px ${FONT}`; };
  const txt = (g, s, x, y, z = 13, o = {}) => { setFont(g, z, o.w); g.textAlign = o.al || "left"; g.fillStyle = o.c || "#fff"; g.fillText(s, x, y); };
  const wide = (g, s, z, w) => { setFont(g, z, w); return g.measureText(s).width; };
  const stars = (g, t, n, al = 1, o = {}) => {
    const x0 = o.x ?? L, y0 = o.y ?? T, w = o.w ?? R - L, h = o.h ?? H - T;
    for (let i = 0; i < n; i++) {
      const s = i + (o.seed || 0) * 97, tw = 0.65 + 0.35 * Math.sin(t * (0.6 + rnd(s + 5) * 1.8) + i);
      g.globalAlpha = clamp(al * (0.25 + 0.75 * rnd(s + 9)) * tw);
      disc(g, x0 + rnd(s) * w, y0 + rnd(s + 3) * h, rnd(s + 7) > 0.88 ? 1.3 : 0.75, "#fff");
    }
    g.globalAlpha = 1;
  };
  const hills = (g, y, c, s = 1, a = 9) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(L, H + 1);
    for (let x = L; x <= R + 5; x += 5) g.lineTo(x, y + a * Math.sin(x * 0.021 * s + s) + a * 0.5 * Math.sin(x * 0.053 + s * 2.3));
    g.lineTo(R + 5, H + 1); g.fill();
  };

  /* The moon's surface: seas, craters and the rays of Tycho, drawn once and kept in three sizes */
  let TEX = null;
  function surface(r) {
    if (!TEX) {
      const c = document.createElement("canvas"), g = c.getContext("2d"), Q = 160;
      c.width = c.height = 320;
      g.translate(Q, Q); g.beginPath(); g.arc(0, 0, Q, 0, TAU); g.clip();
      const q = g.createRadialGradient(-30, -40, 20, 0, 0, Q);
      q.addColorStop(0, "#fffaec"); q.addColorStop(0.75, "#efe6cd"); q.addColorStop(1, "#cfc4a6");
      g.fillStyle = q; g.fillRect(-Q, -Q, 320, 320);
      /* The real seas, north up: Procellarum, Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nectaris, Vaporum,
         Insularum, Nubium, Humorum, Frigoris. Soft ellipses on a layer of their own, so that they melt together.
         Made with gradients, because canvas blur does not work in Safari. */
      const seas = document.createElement("canvas"), q2 = seas.getContext("2d");
      seas.width = seas.height = 320; q2.translate(Q, Q);
      for (const [x, y, a, b, turn] of [[-92, -30, 30, 50, 0.2], [-84, 22, 26, 34, -0.3], [-104, -62, 18, 26, 0.5], [-42, -66, 43, 36, 0], [-14, -58, 22, 20, 0], [30, -54, 27, 23, 0.3], [56, -16, 33, 23, 0.35], [36, -8, 20, 15, 0], [76, -2, 20, 18, 0],
        [105, -46, 14, 18, 0.2], [88, 24, 17, 27, 0.2], [62, 34, 13, 13, 0], [4, -24, 14, 9, 0.2], [-48, 2, 28, 18, 0], [-24, 40, 28, 20, 0.2], [-46, 46, 22, 18, 0], [-76, 58, 15, 16, 0], [-32, -115, 40, 3, -0.1], [26, -113, 36, 3, 0.14]]) {
        q2.save(); q2.translate(x, y); q2.rotate(turn); q2.scale(a + 6, b + 6);
        const s = q2.createRadialGradient(0, 0, 0, 0, 0, 1);
        s.addColorStop(0, "rgba(146,139,127,1)"); s.addColorStop(0.7, "rgba(146,139,127,.92)"); s.addColorStop(0.87, "rgba(146,139,127,.4)"); s.addColorStop(1, "rgba(146,139,127,0)");
        q2.fillStyle = s; q2.fillRect(-1, -1, 2, 2); q2.restore();
      }
      g.globalAlpha = 0.6; g.drawImage(seas, -Q, -Q); g.globalAlpha = 1;
      /* Craters: mostly in the south, few in the seas */
      for (let i = 0; i < 90; i++) {
        const a = rnd(i + 400) * TAU, d = Math.sqrt(rnd(i + 500)) * 150, s = 1.5 + rnd(i + 600) ** 4 * 10, x = d * Math.cos(a), y = d * Math.sin(a);
        if (y < 55 && rnd(i + 700) < 0.72) continue;
        disc(g, x, y, s, "rgba(120,110,90,.17)");
        g.strokeStyle = "rgba(255,252,240,.4)"; g.lineWidth = 1.1; g.beginPath(); g.arc(x + 0.7, y + 0.7, s, 0.2, 2.6); g.stroke();
      }
      /* Tycho with its long rays, then Copernicus, Kepler and Aristarchus */
      const rays = (x, y, r, n, len, al) => {
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + rnd(i + x) * 0.5, l = len * (0.55 + 0.45 * rnd(i + 31 + y)), s = g.createLinearGradient(x, y, x + l * Math.cos(a), y + l * Math.sin(a));
          s.addColorStop(0, `rgba(255,253,244,${al})`); s.addColorStop(1, "rgba(255,253,244,0)"); g.strokeStyle = s; g.lineWidth = r * 0.42; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.stroke();
        }
        disc(g, x, y, r, "rgba(255,253,244,.8)"); disc(g, x, y, r * 0.5, "rgba(170,160,138,.45)");
      };
      rays(-14, 108, 7, 13, 118, 0.42); rays(-54, -14, 5, 9, 30, 0.5); rays(-98, -12, 3.2, 7, 18, 0.5); rays(-116, -46, 3, 5, 12, 0.5);
      const half = (s) => { const n = document.createElement("canvas"); n.width = n.height = s.width / 2; n.getContext("2d").drawImage(s, 0, 0, n.width, n.width); return n; };
      const a = half(c), b = half(half(a));
      TEX = [c, a, b];
    }
    return TEX[r > 40 ? 0 : r > 12 ? 1 : 2];
  }
  /* Moon with its phase, lit on the right before the tilt. dark: color of the unlit side, null for none */
  const paintMoon = (g, x, y, r, o = {}) => {
    const k = o.lit ?? 1, face = surface(r);
    g.save(); g.translate(x, y); g.rotate(((o.tilt || 0) * PI) / 180);
    if (o.dark !== null) disc(g, 0, 0, r, o.dark || "#262b52");
    if (o.shine) {
      g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.rotate((((o.face || 0) - (o.tilt || 0)) * PI) / 180);
      g.globalAlpha = o.shine; g.drawImage(face, -r, -r, r * 2, r * 2); g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, "#7f9fd0"); g.restore();
    }
    g.beginPath(); g.arc(0, 0, r, -PI / 2, PI / 2);
    if (k < 0.995) g.ellipse(0, 0, r * Math.abs(1 - 2 * k), r, 0, PI / 2, k < 0.5 ? -PI / 2 : PI * 1.5, k < 0.5);
    else g.arc(0, 0, r, PI / 2, PI * 1.5);
    g.save(); g.clip(); g.rotate((((o.face || 0) - (o.tilt || 0)) * PI) / 180); g.drawImage(face, -r, -r, r * 2, r * 2);
    if (o.tint) { g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, o.tint); }
    g.restore(); g.restore();
  };
  const paintSun = (g, x, y, r, a = 1) => { glow(g, x, y, r * 3.4, "#ffdf8a", 0.75 * a); disc(g, x, y, r, "#ffd45e"); };
  const spark = (g, x, y, r, c, t = 0) => {
    glow(g, x, y, r * 5, c, 0.55);
    const k = 1 + 0.18 * Math.sin(t * 5);
    g.save(); g.translate(x, y);
    for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.fillStyle = rgba(c, 0.8); g.beginPath(); g.moveTo(-r * 0.28, 0); g.lineTo(0, -r * 3.4 * k); g.lineTo(r * 0.28, 0); g.fill(); }
    g.restore(); disc(g, x, y, r * 0.8, "#fff");
  };
  /* Moon with Earth's shadow over it. dx, dy: shadow center from the moon's center, U: shadow size, all in moon radii */
  const eclipsed = (g, x, y, r, dx, dy, U = 2.7, dim = 1, face = 0) => {
    const tot = ease((U + 0.15 - Math.hypot(dx, dy)) / 1 - 0.35);
    glow(g, x, y, r * 2.1, mix("#f6eccb", "#d2532a", tot), lerp(0.34, 0.42, tot) * dim);
    paintMoon(g, x, y, r, { face });
    g.save(); g.beginPath(); g.arc(x, y, r + 0.4, 0, TAU); g.clip();
    const cx = x + dx * r, cy = y + dy * r, q = g.createRadialGradient(cx, cy, r * (U - 1.2), cx, cy, r * (U + 0.12));
    q.addColorStop(0, rgba("#a3381a", lerp(0.94, 0.74, tot))); q.addColorStop(0.72, rgba("#7a2a18", lerp(0.95, 0.78, tot)));
    q.addColorStop(0.95, "rgba(42,20,32,.93)"); q.addColorStop(1, "rgba(42,20,32,0)");
    g.globalCompositeOperation = "multiply"; g.fillStyle = q; g.fillRect(x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2);
    if (tot > 0) { g.globalCompositeOperation = "screen"; disc(g, x, y, r, rgba("#7a2408", 0.5 * tot)); }
    g.restore();
    return tot;
  };
  /* A soft cloud, drawn once */
  let PUFF = null;
  const cloud = (g, x, y, w, a) => {
    if (a <= 0.01) return;
    if (!PUFF) {
      PUFF = document.createElement("canvas"); PUFF.width = 240; PUFF.height = 110;
      const q = PUFF.getContext("2d");
      for (const [cx, cy, r] of [[60, 66, 42], [98, 50, 48], [142, 52, 50], [182, 66, 42], [120, 74, 46], [84, 76, 34], [160, 78, 34]]) {
        const s = q.createRadialGradient(cx, cy, 0, cx, cy, r);
        s.addColorStop(0, "rgba(206,213,235,.62)"); s.addColorStop(0.55, "rgba(186,194,222,.32)"); s.addColorStop(1, "rgba(176,185,216,0)");
        q.fillStyle = s; q.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
    }
    g.globalAlpha = clamp(a); g.drawImage(PUFF, x - w / 2, y - w * 0.23, w, w * 0.46); g.globalAlpha = 1;
  };

  /* Clouds drifting across a scene, by cloud cover in percent */
  const veil = (g, t, cover) => {
    if (cover === null || cover === undefined || cover <= 20) return;
    for (let i = 0; i < 9; i++) {
      const w = 130 + rnd(i + 30) * 120, far = R - L + w;
      cloud(g, L - w / 2 + ((rnd(i + 10) * far + t * (3 + rnd(i) * 4)) % far), T + 50 + rnd(i + 20) * 130, w, ((cover - 20) / 80) * 0.8);
    }
  };

  /* ------------------------------------------------------------------ */
  /* The space station                                                   */
  /* ------------------------------------------------------------------ */
  /* About 108 units wide, like the real one in meters. sun: where the light glints along the panels, 0 to 1 */
  function station(g, x, y, size, turn, t, glint) {
    const s = size / 108;
    g.save(); g.translate(x, y); g.rotate(turn); g.scale(s, s); g.transform(1, 0.1, -0.3, 0.86, 0, 0);
    const slab = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(a, b, w, h); };
    const shade = (a, b, w, h, up, c0 = "#f4f6fa", c1 = "#8d94a8") => {
      const q = up ? g.createLinearGradient(a, 0, a + w, 0) : g.createLinearGradient(0, b, 0, b + h);
      q.addColorStop(0, mix(c1, "#ffffff", 0.35)); q.addColorStop(0.35, c0); q.addColorStop(1, c1);
      g.fillStyle = q; box(g, a, b, w, h, Math.min(w, h) * 0.32);
    };
    const fine = size > 70, face = 0.84 + 0.16 * Math.cos(t * 0.25);
    /* Eight solar wings, two blankets each, turning slowly to follow the sun */
    const wing = (cx, dir, i) => {
      const len = 34, w = 5 * face, q = g.createLinearGradient(0, dir * 5, 0, dir * (5 + len));
      q.addColorStop(0, "#8c4d1e"); q.addColorStop(0.5, "#c9812f"); q.addColorStop(1, "#7a3f1c");
      for (const side of [-1, 1]) {
        const a = side < 0 ? cx - 0.6 - w : cx + 0.6, top = dir < 0 ? -5 - len : 5;
        g.fillStyle = q; g.fillRect(a, top, w, len);
        if (fine) {
          g.strokeStyle = "rgba(255,214,150,.45)"; g.lineWidth = 0.22; g.beginPath();
          for (let k = 1; k < 17; k++) { g.moveTo(a, top + k * 2); g.lineTo(a + w, top + k * 2); }
          g.moveTo(a + w / 2, top); g.lineTo(a + w / 2, top + len); g.stroke();
        }
        /* Light running along the panel */
        const p = clamp(1 - Math.abs(glint * 1.5 - 0.25 - (cx + 54) / 108 - (dir > 0 ? 0.08 : 0)) * 4.5);
        if (p > 0) { g.fillStyle = `rgba(255,240,205,${(p * 0.75).toFixed(3)})`; g.fillRect(a, top, w, len); }
        /* The newer, shorter panels in front */
        if (i % 2) slab(a + 0.3, dir < 0 ? -5 - len * 0.62 : 7, w - 0.6, len * 0.56, "rgba(36,42,92,.72)");
      }
      slab(cx - 0.35, dir < 0 ? -5 - len : 3, 0.7, len + 2, "#d9dde8");
    };
    [-48.5, -35, 35, 48.5].forEach((c, i) => { wing(c, -1, i); wing(c, 1, i); });
    /* Truss */
    slab(-54, -1.7, 108, 3.4, "#7f879c"); slab(-54, -1.7, 108, 1.1, "#dfe3ec");
    if (fine) {
      g.strokeStyle = "rgba(28,32,60,.55)"; g.lineWidth = 0.4; g.beginPath();
      for (let k = -54; k < 54; k += 4) { g.moveTo(k, -1.7); g.lineTo(k + 2, 1.7); g.lineTo(k + 4, -1.7); }
      g.stroke();
    }
    /* White radiators */
    for (const c of [-20.5, 13.5]) for (let k = 0; k < 3; k++) {
      slab(c + k * 2.5, 2.6, 2.1, 17, k % 2 ? "#e8ebf3" : "#ffffff");
      if (fine) { g.strokeStyle = "rgba(110,120,150,.5)"; g.lineWidth = 0.25; g.beginPath(); for (let j = 1; j < 7; j++) { g.moveTo(c + k * 2.5, 2.6 + j * 2.43); g.lineTo(c + k * 2.5 + 2.1, 2.6 + j * 2.43); } g.stroke(); }
    }
    for (const c of [-41.8, 41.8]) slab(c - 1.2, 2, 2.4, 11, "#eef0f6");
    /* Modules: Russian part at the back, labs in front */
    shade(-2.3, 3, 4.6, 8, true); shade(-2.1, 11.6, 4.2, 12, true, "#e6e3d6", "#8b8878"); shade(-2.5, 24, 5, 13, true, "#dcdccf", "#85857a");
    for (const d of [-1, 1]) { slab(d < 0 ? -13.5 : 3, 28.5, 10.5, 2.8, "#39467e"); if (fine) slab(d < 0 ? -13.5 : 3, 29.7, 10.5, 0.3, "#8fa0d8"); }
    shade(-2.6, -11.5, 5.2, 9.5, true); shade(-2.4, -20.5, 4.8, 8.4, true);
    shade(-10.2, -19.2, 7.6, 4.8, false); shade(2.6, -19.6, 11.8, 5.2, false); shade(8.2, -23.6, 4.2, 3.6, true);
    shade(2.7, 4.2, 6, 3.6, false); shade(-8.8, 4.2, 6, 3.6, false, "#e9e4da", "#8f897b");
    /* A docked capsule and the round window of the cupola */
    g.fillStyle = "#fbfbfd"; g.beginPath(); g.moveTo(-1.9, -21); g.lineTo(1.9, -21); g.lineTo(1.1, -25.6); g.lineTo(-1.1, -25.6); g.fill();
    disc(g, 0, 6.6, 1.1, "#7fd0ff");
    g.restore();
  }

  /* Earth from orbit: night side with city lights, thin blue air, and a sunrise coming along the edge */
  function orbitView(g, t, q) {
    fillBg(g, "#02030b", "#0a1030"); stars(g, t * 0.4, 90, 0.75, { seed: 4 });
    const cx = 170, r = 620, top = 168, cy = top + r, day = ease(q * 1.25 - 0.1), sx = lerp(R + 30, 262, day), a = Math.asin(clamp((sx - cx) / r, -0.6, 0.6)), sy = cy - r * Math.cos(a);
    glow(g, sx, sy, 210, "#5fb4ff", 0.35 + 0.35 * day);
    for (const [w, c, k] of [[16, "#2f7fe0", 0.12], [9, "#4fa8f5", 0.22], [4, "#9adcff", 0.5]]) ring(g, cx, cy, r + w / 2 - 1, rgba(c, k), w);
    const e = g.createRadialGradient(sx, sy + 40, 10, sx, sy + 40, 330);
    e.addColorStop(0, mix("#0c1c46", "#5a9ede", day * 0.75)); e.addColorStop(0.45, mix("#081030", "#17397a", day * 0.7)); e.addColorStop(1, "#050a20");
    disc(g, cx, cy, r, e);
    g.save(); g.beginPath(); g.arc(cx, cy, r - 1, 0, TAU); g.clip();
    /* Cities in clusters, thinner near the edge, drifting as the station moves */
    const span = 0.9, drift = t * 0.006;
    for (let i = 0; i < 260; i++) {
      const c = Math.floor(rnd(i + 900) * 13), u = rnd(c + 40) * span + (rnd(i + 60) + rnd(i + 61) - 1) * 0.055, v = rnd(c + 80) + (rnd(i + 62) + rnd(i + 63) - 1) * 0.16;
      const th = ((((u - drift) % span) + span) % span) - span / 2, d = 3 + clamp(v, 0.02, 1.2) ** 1.7 * 62, x = cx + (r - d) * Math.sin(th), y = cy - (r - d) * Math.cos(th);
      const lit = clamp(1 - (1 - Math.abs(x - sx) / 190) * day * 1.4);
      if (lit > 0.03) { g.globalAlpha = lit * (0.35 + 0.65 * rnd(i + 70)); disc(g, x, y, 0.45 + rnd(i + 71) * 0.75, i % 4 ? "#ffcf80" : "#fff1cf"); }
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 9; i++) {
      const th = ((((rnd(i + 300) * span - drift * 1.2) % span) + span) % span) - span / 2, d = 9 + rnd(i + 310) * 46, x = cx + (r - d) * Math.sin(th), y = cy - (r - d) * Math.cos(th);
      g.save(); g.translate(x, y); g.rotate(th); g.scale(1, 0.2); cloud(g, 0, 0, 70 + rnd(i + 320) * 80, 0.16 + 0.4 * day); g.restore();
    }
    g.restore();
    glow(g, sx, sy, 46 * day, "#fff3cf", day); glow(g, sx, sy, 120 * day, "#ffd58a", 0.5 * day);
    if (day > 0.2) line(g, [[sx - 90 * day, sy], [sx + 90 * day, sy]], `rgba(255,240,205,${(0.4 * day).toFixed(2)})`, 1);
  }

  /* ------------------------------------------------------------------ */
  /* Scenes: for each event a diagram and an effect                      */
  /* Every scene gets (g, t, s) and returns the line under the title, or  */
  /* [line, title]. s.e is the event, s.live is true while it happens.    */
  /* ------------------------------------------------------------------ */
  const span = (s, from, to, seconds, t) => (s.live ? clamp((s.now - from) / (to - from)) : loop(t, seconds));
  const lunarStage = (e, m) => (m < e.u1 ? "before" : e.total && m >= e.u2 && m <= e.u3 ? "total" : m < e.max ? "in" : m <= e.u4 ? "out" : "after");
  const SCENES = {
    lunar: {
      diagram(g, t, s) {
        const e = s.e, a = e.u1 - 22 * MIN, b = e.u4 + 22 * MIN, m = lerp(a, b, span(s, a, b, 13, t)), flip = s.lat < 0 ? -1 : 1;
        fillBg(g, N1, "#171c47"); stars(g, t, 40, 0.6);
        /* The moon moves east, which is left when you look at it from the north */
        const cx = 170, U = e.umbra, P = e.pen, r = Math.min(15.4, 65 / P), cy = 124, off = e.low, X = (k) => { const d = Math.sqrt(Math.max(0, e.sep(k) ** 2 - off * off)); return cx - (k < e.max ? -d : d) * r * flip; };
        disc(g, cx, cy, r * P, "rgba(255,255,255,.055)"); disc(g, cx, cy, r * U, "rgba(150,52,26,.42)");
        ring(g, cx, cy, r * U, "#e0764a", 1.3); ring(g, cx, cy, r * P, "rgba(255,255,255,.28)", 1, [3, 4]);
        const y = cy - r * off * flip, x = X(m);
        line(g, [[X(a) + 12 * flip, y], [X(b) - 12 * flip, y]], "rgba(255,255,255,.35)", 1);
        eclipsed(g, x, y, r, (cx - x) / r, (cy - y) / r, U, 0.7);
        const x0 = 24, q = (k) => x0 + ((k - a) / (b - a)) * (W - 2 * x0);
        g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(x0, 200, W - 2 * x0, 5);
        g.fillStyle = "#8d5a63"; g.fillRect(q(e.u1), 200, q(e.u4) - q(e.u1), 5);
        if (e.total) { g.fillStyle = "#e0603a"; g.fillRect(q(e.u2), 200, q(e.u3) - q(e.u2), 5); }
        disc(g, q(m), 202.5, 5.5, "#fff"); txt(g, s.time(m), clamp(q(m), 34, W - 34), 194, 12.5, { al: "center", w: 500 });
        (e.total ? [e.u1, e.u2, e.u3, e.u4] : [e.u1, e.max, e.u4]).forEach((k) => txt(g, s.time(k), q(k), 219, 11, { al: "center" }));
        return s.v(`lunar_${lunarStage(e, m)}`, { start: s.time(e.u1), end: s.time(e.u4) });
      },
      effect(g, t, s) {
        const e = s.e, a = e.u1 - 30 * MIN, b = e.u4 + 30 * MIN, m = lerp(a, b, span(s, a, b, 16, t)), h = s.shadow(m), d = Math.hypot(h.x, h.y), tot = ease((e.umbra + 0.15 - d) / 1 - 0.35);
        fillBg(g, mix(N1, "#0a0714", tot), mix(N2, "#2a1226", tot)); stars(g, t, 90, lerp(0.35, 1.1, tot));
        eclipsed(g, 186, 143, 66, h.x, -h.y, e.umbra, 1, s.moon(m).face);
        const stage = lunarStage(e, m);
        return [s.v(`lunar_${stage}`, { start: s.time(e.u1), end: s.time(e.u4) }), stage === "total" ? s.v("lunar_blood") : null];
      },
    },
    solar: {
      diagram(g, t, s) {
        const e = s.e, pad = (e.end - e.start) * 0.17, a = e.start - pad, b = e.end + pad, m = lerp(a, b, span(s, a, b, 12, t)), X = (k) => 16 + ((k - a) / (b - a)) * 308;
        fillBg(g, "#235a96", "#6fb0e2");
        const top = Math.max(...e.curve.map((q) => q.clear), 1), Y = (v) => 204 - (v / top) * 104, P = [], Q = e.curve.map((q) => [X(q.t), Y(q.clear)]);
        e.curve.forEach((q) => q.t <= m && P.push([X(q.t), Y(q.clear * (1 - q.covered))]));
        const now = s.bite(m), last = [X(m), Y(clearSky(now.el) * (1 - now.covered))];
        P.push(last);
        g.fillStyle = "rgba(255,212,94,.55)"; g.beginPath(); g.moveTo(16, 204); P.forEach((q) => g.lineTo(...q)); g.lineTo(last[0], 204); g.fill();
        line(g, Q, "rgba(255,255,255,.8)", 1.4, [5, 4]); line(g, P, "#ffd45e", 2.4); line(g, [[16, 204], [324, 204]], "rgba(255,255,255,.8)", 1); disc(g, ...last, 5, "#fff");
        const r = 22, sx = 296, sy = 38;
        g.save(); g.beginPath(); g.arc(sx, sy, r, 0, TAU); g.clip(); disc(g, sx, sy, r, "#ffd45e"); disc(g, sx + now.x * r, sy - now.y * r, r * now.k, "#1d4c80"); g.restore();
        [e.start, e.max, e.end].forEach((k, i, l) => (i !== 1 || (X(k) - X(l[0]) > 44 && X(l[2]) - X(k) > 44)) && txt(g, s.time(k), clamp(X(k), 30, 310), 220, 11.5, { al: "center" }));
        return s.v("solar_during", { covered: Math.round(now.covered * 100) });
      },
      effect(g, t, s) {
        const e = s.e, pad = (e.end - e.start) * 0.08, a = e.start - pad, b = e.end + pad, m = lerp(a, b, span(s, a, b, 13, t)), q = s.bite(m), c = q.covered, sky = skyColors(q.el);
        const p = mix(sky.top, "#122546", c * 1.1), l = mix(sky.low, "#4c5f86", c);
        fillBg(g, p, l);
        const x = 176, y = 140, r = 50;
        glow(g, x, y, r * lerp(3.2, 2.2, c), "#ffe6a0", lerp(0.85, 0.55, c)); disc(g, x, y, r, "#ffd45e");
        g.save(); g.beginPath(); g.arc(x, y, r + 0.6, 0, TAU); g.clip(); disc(g, x + q.x * r, y - q.y * r, r * q.k, mix(p, l, 0.42)); g.restore();
        hills(g, 212, mix("#1f5a4a", "#0c1c2c", c), 1, 6);
        return c > 0.004 ? s.v("solar_during", { covered: Math.round(c * 100) }) : s.v(m < e.max ? "solar_before" : "solar_after");
      },
    },
    super: {
      diagram(g, t, s) {
        fillBg(g, N1, N2); stars(g, t, 46, 0.6);
        const x = 170, y = 136, b = 66, a = (b * s.e.km) / s.e.far.km, k = ease(ping(t, 7) * 1.4 - 0.2);
        glow(g, x + 20, y, 120, "#f6eccb", 0.25);
        g.save(); g.beginPath(); g.rect(L, T, x - L, H - T); g.clip(); paintMoon(g, x, y, a, { tint: "#c9cbe0" }); g.restore();
        g.save(); g.beginPath(); g.rect(x, T, R - x, H - T); g.clip(); paintMoon(g, x, y, lerp(a, b, k)); g.restore();
        line(g, [[x, y - 70], [x, y + 74]], "#fff", 1.3, [3, 4]);
        txt(g, s.km(s.e.far.km), x - 76, y + 4, 12.5, { al: "right" }); txt(g, s.km(s.e.km), x + 76, y + 4, 12.5, { w: 500 });
        txt(g, s.day(s.e.far.t, { month: "short", year: "numeric" }), x - 14, 219, 12, { al: "right" }); txt(g, s.day(s.e.t), x + 14, 219, 12);
        return s.v("super_a", { percent: Math.round((s.e.far.km / s.e.km - 1) * 100) });
      },
      effect(g, t, s) {
        const k = ease(ping(t, 14) * 1.25 - 0.1);
        fillBg(g, mix("#1a1d4a", "#10153c", k), mix("#a5566a", "#3a4390", k)); stars(g, t, 50, 0.2 + 0.6 * k);
        const y = lerp(228, 134, k);
        glow(g, 206, y, 190, mix("#ff9c56", "#f8efd2", k), 0.5); paintMoon(g, 206, y, 80, { tint: mix("#ffa45c", "#ffffff", k), face: s.e.face });
        hills(g, 188, "#1b1d45", 1, 10); hills(g, 204, "#0d0f2a", 1.7, 8);
        return s.v("super_b");
      },
    },
    blue: {
      diagram(g, t, s) {
        fillBg(g, "#101a48", "#22397c");
        const d = s.month, rows = Math.ceil((d.first + d.days) / 7), gap = rows > 5 ? 26 : 29;
        for (let i = 1; i <= d.days; i++) {
          const c = i - 1 + d.first, x = 43 + (c % 7) * 42.4, y = 78 + Math.floor(c / 7) * gap, two = i === d.b, on = two || i === d.a, age = d.ages[i - 1];
          if (on) glow(g, x, y, 26, two ? "#6fb7ff" : "#f6eccb", 0.6);
          paintMoon(g, x, y, on ? 11 : 8, { lit: on ? 1 : (1 - cos(age)) / 2, tilt: (age > 180) !== (s.lat < 0) ? 180 : 0, dark: "#1a2658" });
          if (two) { const q = loop(t, 2.6); ring(g, x, y, 13 + q * 11, rgba("#8fd0ff", 1 - q), 2); ring(g, x, y, 13.5, "#8fd0ff", 2); }
          if (on) txt(g, i, x + 16, y + 4, 12, { w: 500 });
        }
        return s.v("blue_a");
      },
      effect(g, t, s) {
        fillBg(g, "#071233", "#17448c"); stars(g, t, 70, 0.8);
        const x = 176, y = 142;
        glow(g, x, y, 150, "#59a9ff", 0.55);
        for (let i = 0; i < 4; i++) { const q = loop(t + i * 1.5, 6); ring(g, x, y, 54 + q * 92, rgba("#9cd2ff", 0.55 * (1 - q) ** 1.4), 2); }
        paintMoon(g, x, y, 54, { tint: "#b9dcff", face: s.e.face });
        return s.v("blue_b");
      },
    },
    black: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47"); stars(g, t, 40, 0.5);
        const cx = 196, cy = 138, r = 60, p = loop(t, 14), k = p < 0.8 ? ease(p / 0.8) : 1, a = lerp(PI * 3, PI, k);
        for (let i = 0; i < 6; i++) { const y = 90 + i * 19; line(g, [[L, y], [78, y]], "rgba(255,212,94,.4)", 1.2); disc(g, lerp(L, 78, loop(t * 0.8 + i * 0.17, 1)), y, 2, "#ffd45e"); }
        glow(g, L - 6, 138, 96 - L * 0.4, "#ffd45e", 0.8); ring(g, cx, cy, r, "rgba(255,255,255,.35)", 1.2, [3, 4]);
        const half = (x, y, z, c, d) => { disc(g, x, y, z, d); g.fillStyle = c; g.beginPath(); g.arc(x, y, z, PI / 2, PI * 1.5); g.fill(); };
        half(cx, cy, 17, "#5fa8e8", "#1b2f5e");
        const mx = cx + r * Math.cos(a), my = cy + r * Math.sin(a);
        half(mx, my, 9, "#f4edd6", "#343a66");
        if (k >= 1) ring(g, mx, my, 14, "#fff", 1.4);
        txt(g, s.v("label_earth"), cx, cy + 34, 12, { al: "center" }); txt(g, s.v("label_sun"), L + 14, 218, 12);
        return s.v(k >= 1 ? "black_a2" : "black_a1");
      },
      effect(g, t, s) {
        fillBg(g, "#04050f", "#0e1230");
        const far = Math.max(1, (R - L) / W);
        g.save(); g.translate(170, 150); g.rotate(-0.5 + Math.sin(t * 0.03) * 0.08);
        for (let i = 0; i < 11; i++) glow(g, (-275 + i * 55) * far, Math.sin(i * 1.7) * 14, 74 * far, i % 2 ? "#8b7fd0" : "#6f8fd6", 0.2);
        for (let i = 0; i < 330 * far; i++) {
          const x = (rnd(i) - 0.5) * 600 * far, b = rnd(i + 40) < 0.55, y = b ? (rnd(i + 80) + rnd(i + 90) - 1) * 46 : (rnd(i + 80) - 0.5) * 420 * far;
          g.globalAlpha = (0.3 + 0.7 * rnd(i + 20)) * (0.7 + 0.3 * Math.sin(t * 1.4 + i)); disc(g, x, y, rnd(i + 60) > 0.93 ? 1.3 : 0.7, "#fff");
        }
        g.restore(); g.globalAlpha = 1;
        disc(g, 186, 142, 46, "#04050f"); ring(g, 186, 142, 46, "rgba(190,205,255,.5)", 1.2);
        return s.v("black_b");
      },
    },
    harvest: {
      diagram(g, t, s) {
        fillBg(g, "#3a2550", "#c56a4a");
        const D = s.e.evenings, n = D.length, mins = (k) => s.minutes(k), all = D.flatMap((q) => [mins(q.rise), mins(q.set)]), lo = Math.min(...all), hi = Math.max(...all);
        const gap = 250 / Math.max(1, n - 1), X = (i) => 46 + i * gap, Y = (m) => 88 + ((m - lo) / Math.max(30, hi - lo)) * 100, i0 = Math.min(n - 1, Math.floor(loop(t, 9) * n));
        line(g, D.map((q, i) => [X(i), Y(mins(q.set))]), "rgba(255,212,94,.9)", 1.5, [5, 4]);
        const right = Y(mins(D[n - 1].set)) - 8;
        txt(g, s.v("label_sunset"), 326, right < 70 ? right + 20 : right, 12, { al: "right", c: "#ffe29a" });
        line(g, D.map((q, i) => [X(i), Y(mins(q.rise))]), "rgba(255,255,255,.35)", 1.2);
        D.forEach((q, i) => {
          const on = i === i0, y = Y(mins(q.rise));
          if (on) glow(g, X(i), y, 32, "#ffd08a", 0.7);
          paintMoon(g, X(i), y, on ? 13 : 9, { tint: "#ffcf8f", lit: q.lit.lit, tilt: q.lit.tilt, dark: "#5a3350" });
          txt(g, s.day(q.rise, { day: "numeric" }), X(i), 219, 11.5, { al: "center", w: on ? 500 : 400 });
        });
        return s.v("harvest_a", { day: s.day(D[i0].rise), rise: s.time(D[i0].rise) });
      },
      effect(g, t, s) {
        fillBg(g, "#2b1c47", "#e08646"); glow(g, 196, 142, 170, "#ffb54d", 0.65); paintMoon(g, 196, 142, 60, { tint: "#ffc066", face: s.e.face }); hills(g, 196, "#5a2f33", 1, 5);
        for (let l = 0; l < 2; l++) {
          const step = l ? 7.8 : 9.4;
          for (let i = Math.floor(L / step); i < R / step + 1; i++) {
            const x = (i + rnd(i + l * 50 + 300) * 0.7) * step - 6, h = (l ? 40 : 54) + rnd(i + 309) * 18, w = Math.sin(t * 1.2 + x * 0.025 + l) * 5 + 3, c = l ? "#2a1426" : "#4a2430", by = H + 4, tx = x + w, ty = by - h;
            g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, by); g.quadraticCurveTo(x, by - h * 0.6, tx, ty); g.stroke();
            g.fillStyle = c; g.beginPath();
            for (let k = 0; k < 5; k++) for (const e of [-1, 1]) { const ex = tx - w * 0.06 * k + e * 1.8, ey = ty + k * 4.2; g.moveTo(ex, ey); g.ellipse(ex, ey, 1.7, 3.8, e * 0.5 + w * 0.03, 0, TAU); }
            g.fill();
          }
        }
        return s.v("harvest_b");
      },
    },
    shine: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47"); stars(g, t, 36, 0.5);
        const S = [L + 8, 152], e = [262, 158], m = [150, 94], go = (a, b, q, c) => disc(g, lerp(a[0], b[0], q), lerp(a[1], b[1], q), 2.6, c), back = [[m[0] + 4, m[1] + 12], [e[0] - 14, e[1] + 14]];
        glow(g, ...S, 100, "#ffd45e", 0.8); line(g, [S, e], "rgba(255,212,94,.45)", 1.4); line(g, [e, m], "rgba(120,190,255,.5)", 1.4); line(g, back, "rgba(255,255,255,.3)", 1.4, [3, 4]);
        for (let i = 0; i < 3; i++) { const q = loop(t + i, 3); go(S, e, q, "#ffd45e"); go(e, m, q, "#8fd0ff"); go(...back, q, "#fff"); }
        disc(g, ...e, 27, "#1b2f5e");
        g.save(); g.beginPath(); g.arc(...e, 27, 0, TAU); g.clip(); disc(g, e[0] - 9, e[1], 27, "#4f9be0"); disc(g, e[0] - 16, e[1] - 8, 9, "#79c08a"); disc(g, e[0] - 6, e[1] + 13, 7, "#79c08a"); g.restore();
        paintMoon(g, ...m, 17, { lit: 0.1, tilt: 180, shine: 0.5 });
        txt(g, s.v("label_sun"), L + 16, 218, 12); txt(g, s.v("label_earth"), e[0], 204, 12, { al: "center" }); txt(g, s.v("label_moon"), m[0] - 24, m[1] + 4, 12, { al: "right" });
        return s.v("shine_a");
      },
      effect(g, t, s) {
        const k = 0.12 + 0.42 * ease(ping(t, 8));
        fillBg(g, "#131a4e", "#c97a6a"); stars(g, t, 40, 0.5, { h: 120 - T }); glow(g, 186, 138, 120, "#cfe0ff", 0.22);
        paintMoon(g, 186, 138, 58, { lit: Math.max(0.03, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: "#232a63", shine: k }); hills(g, 208, "#141433", 1.3, 7);
        return s.v(s.e.evening ? "shine_evening" : "shine_morning");
      },
    },
    meteor: {
      diagram(g, t, s) {
        fillBg(g, N1, N2); stars(g, t, 60, 0.6, { h: 160 - T });
        const cx = 206, cy = 100;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * TAU + 0.2, c = Math.cos(a), d = Math.sin(a) * 0.72;
          line(g, [[cx + c * 18, cy + d * 18], [cx + c * 92, cy + d * 92]], "rgba(255,255,255,.16)", 1);
          const q = loop(t * 0.7 + rnd(i) * 3, 2.2) * 1.8;
          if (q < 1) { const r = lerp(20, 92, q), b = Math.max(18, r - 26); line(g, [[cx + c * b, cy + d * b], [cx + c * r, cy + d * r]], `rgba(255,255,255,${(1 - q).toFixed(2)})`, 2); }
        }
        ring(g, cx, cy, 9, "#ffd86b", 2);
        /* Meteors per hour through the night */
        const B = s.e.hours, n = B.length, top = Math.max(...B.map((q) => q.rate), 1), w = 308 / n;
        g.fillStyle = "rgba(12,17,48,.75)"; g.fillRect(L, 168, R - L, H - 168);
        const skip = Math.ceil(26 / w);
        B.forEach((q, i) => {
          const h = Math.max(1, (q.rate / top) * 32), x = 16 + i * w;
          g.fillStyle = q.t >= s.e.start - 20 * MIN && q.t <= s.e.end ? "#ffd86b" : "rgba(255,255,255,.5)"; g.fillRect(x + w * 0.12, 206 - h, w * 0.76, h);
          if (i % skip === 0) txt(g, s.hour(q.t), x + w / 2, 220, 11, { al: "center" });
        });
        return s.v("meteor_a");
      },
      effect(g, t, s) {
        fillBg(g, "#080c26", "#2a3578"); stars(g, t, 110, 0.9);
        const n = Math.round(3 + 5 * clamp(s.e.best / 80));
        for (let i = 0; i < n; i++) {
          const d = 2.6 + rnd(i + 70) * 2.6, c = Math.floor((t + i * 1.1) / d), q = loop(t + i * 1.1, d) * 3.2;
          if (q > 1) continue;
          const k = c * 13 + i * 7, x = L + 80 + rnd(k) * (R - L - 40), y = T - 10 + rnd(k + 1) * 90, len = 60 + rnd(k + 2) * 70, dx = -0.86, dy = 0.5, x1 = x + dx * len * 2 * q, y1 = y + dy * len * 2 * q, a = Math.sin(q * PI);
          const f = g.createLinearGradient(x1, y1, x1 - dx * len, y1 - dy * len);
          f.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`); f.addColorStop(0.3, `rgba(170,215,255,${(a * 0.6).toFixed(3)})`); f.addColorStop(1, "rgba(170,215,255,0)");
          g.strokeStyle = f; g.lineWidth = 2.4; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - dx * len, y1 - dy * len); g.stroke(); glow(g, x1, y1, 12, "#dff0ff", a * 0.9);
        }
        hills(g, 196, "#10143a", 1.2, 10); hills(g, 210, "#080a20", 2, 6);
        return s.v("meteor_b");
      },
    },
    pair: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47");
        const x = 222, y = 136, r = 78, path = s.e.path, f = ease(ping(t, 12)) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i, dx = lerp(path[i].x, path[i + 1].x, k), dy = lerp(path[i].y, path[i + 1].y, k);
        /* Two degrees across, a little more than strong binoculars */
        const z = r / 0.95;
        g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); fillBg(g, "#1b2360", "#3a4694"); stars(g, t, 50, 0.6, { x: x - r, y: y - r, w: r * 2, h: r * 2, seed: 3 });
        ring(g, x, y, z * 0.26, "rgba(255,255,255,.55)", 1.2, [3, 4]);
        const [p, q] = s.e.planets, A = [x - (dx * z) / 2, y + (dy * z) / 2], B = [x + (dx * z) / 2, y - (dy * z) / 2];
        const spot = (n, [a, b]) => (n === "venus" || n === "jupiter" ? spark(g, a, b, n === "venus" ? 3.6 : 3, PLANET[n], t) : (glow(g, a, b, 14, PLANET[n], 0.6), disc(g, a, b, 3, PLANET[n])));
        spot(q, B); spot(p, A); g.restore();
        ring(g, x, y, r, "rgba(255,255,255,.7)", 2.5);
        const day = lerp(path[i].t, path[i + 1].t, k);
        txt(g, s.day(day), 16, 100, 15, { w: 500 }); txt(g, s.v("pair_a", { separation: s.num(Math.hypot(dx, dy), 1) }), 16, 119, 12.5);
        txt(g, s.v("label_dashed"), 16, 200, 11.5); txt(g, s.v("label_moon_size"), 16, 215, 11.5);
        return s.v(s.e.evening ? "pair_evening" : "pair_morning");
      },
      effect(g, t, s) {
        const [p, q] = s.e.planets, c = s.e.path.mid, z = clamp(34 / Math.max(0.3, Math.hypot(c.x, c.y)), 30, 90), big = (n) => ({ venus: 5.4, jupiter: 4.4, mars: 3, saturn: 3 })[n];
        fillBg(g, "#1a2158", s.e.evening ? "#f0945c" : "#e88f86"); stars(g, t, 26, 0.35, { h: 100 - T });
        const x = 198, y = 128 + Math.sin(t * 0.25) * 3, a = [x - (c.x * z) / 2, y + (c.y * z) / 2], b = [x + (c.x * z) / 2, y - (c.y * z) / 2];
        spark(g, ...a, big(p), PLANET[p], t); spark(g, ...b, big(q), PLANET[q], t + 1);
        hills(g, 196, "#3a2450", 1.1, 8); hills(g, 210, "#1a1230", 1.8, 6);
        return s.v(s.e.evening ? "pair_evening" : "pair_morning");
      },
    },
    occ: {
      diagram(g, t, s) {
        const day = s.e.day;
        fillBg(g, day ? "#2b6fb4" : N1, day ? "#9fd0f2" : N2);
        if (!day) stars(g, t, 40, 0.6);
        const x = 170, y = 140, r = 52, { in: a, out: b } = s.e, P = (k) => [x + lerp(a.x, b.x, k) * r, y - lerp(a.y, b.y, k) * r], far = 1.15 / Math.max(0.6, Math.hypot(a.x - b.x, a.y - b.y));
        const k = s.live ? clamp((s.now - s.e.start) / (s.e.end - s.e.start), -far, 1 + far) : lerp(-far, 1 + far, loop(t, 9)), gone = k > 0 && k < 1;
        if (day) disc(g, x, y, r, "rgba(255,255,255,.13)");
        paintMoon(g, x, y, r, { lit: Math.max(0.045, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: day ? null : "#262b52" }); ring(g, x, y, r, "rgba(255,255,255,.75)", 1.2);
        line(g, [P(-far), P(0)], "#fff", 1.3); line(g, [P(0), P(1)], "rgba(255,255,255,.6)", 1.3, [3, 5]); line(g, [P(1), P(1 + far)], "#fff", 1.3);
        disc(g, ...P(0), 2.6, "#fff"); disc(g, ...P(1), 2.6, "#fff");
        if (!gone) spark(g, ...P(k), 3.6, PLANET[s.e.planet], t);
        for (const [p, m] of [[P(0), s.e.start], [P(1), s.e.end]]) {
          /* On the side of the line that is free */
          const left = p[0] < x, rises = (P(1)[1] - P(0)[1]) * (P(1)[0] - P(0)[0]) < 0;
          txt(g, s.time(m), p[0] + (left ? -10 : 10), p[1] + (left === rises ? -8 : 16), 13, { al: left ? "right" : "left", w: 500 });
        }
        return s.v(gone ? "occ_hidden" : k <= 0 ? "occ_before" : "occ_after");
      },
      effect(g, t, s) {
        const day = s.e.day;
        fillBg(g, day ? "#3f86c9" : "#0a0f30", day ? "#ffd9ae" : "#343f86");
        if (!day) stars(g, t, 60, 0.7);
        const x = 206, y = 144, r = 60, p = s.live ? clamp((s.now - s.e.start) / (s.e.end - s.e.start)) * 0.26 + 0.36 : loop(t, 8), { in: a, out: b } = s.e, n = Math.max(0.4, Math.hypot(b.x - a.x, b.y - a.y)), dx = (b.x - a.x) / n, dy = (b.y - a.y) / n;
        const at = (q, far) => [x + (q.x + dx * far) * r, y - (q.y + dy * far) * r], c = PLANET[s.e.planet];
        if (day) disc(g, x, y, r, "rgba(255,255,255,.12)");
        glow(g, x, y, 110, "#ffffff", 0.2); paintMoon(g, x, y, r, { lit: Math.max(0.05, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: day ? null : "#262b52" });
        const back = p > 0.62;
        if (p < 0.36) { const q = p / 0.36; spark(g, ...at(a, -1.3 * (1 - q)), q > 0.92 ? (4.6 * (1 - q)) / 0.08 : 4.6, c, t); }
        else if (back) { const q = (p - 0.62) / 0.38, f = q < 0.12 ? 1 + 2.6 * (1 - q / 0.12) : 1, o = at(b, q * 0.9); glow(g, ...o, 16 * f, "#ffffff", 0.75); spark(g, ...o, 4.2, c, t); }
        return s.v(p < 0.36 ? "occ_before" : back ? "occ_after" : "occ_hidden");
      },
    },
    aurora: {
      diagram(g, t, s) {
        fillBg(g, "#071a2c", "#0f3a46"); stars(g, t, 40, 0.4);
        /* One bar per step of the scale, lit up to the level now */
        const e = s.e, n = 10, k = ease(loop(t, 7) * 4), now = e.level / e.max, need = clamp(e.needed / e.max), Y = (v) => 200 - v * 112;
        for (let i = 0; i < n; i++) {
          const v = (i + 1) / n, on = v <= now + 0.05, h = 112 * v * (on ? k : 1), c = v >= need ? "#5cf0a0" : "#3f9f96", x = 24 + i * 29.6;
          if (on && v >= need) glow(g, x + 12, 200 - h + 8, 34, "#5cf0a0", 0.4 * k);
          g.fillStyle = on ? c : "rgba(255,255,255,.13)"; g.fillRect(x, 200 - h, 23, h);
          txt(g, s.num((e.max / n) * (i + (e.max === 9 ? 0 : 1)) * (e.max === 9 ? 10 / 9 : 1)), x + 11.5, 216, 11, { al: "center" });
        }
        line(g, [[16, Y(need)], [W - 16, Y(need)]], "rgba(255,255,255,.85)", 1.3, [5, 4]); txt(g, s.v("label_needed"), 18, Y(need) - 6, 12, { w: 500 });
        return s.v("aurora_a");
      },
      effect(g, t, s) {
        fillBg(g, "#050a20", "#0e2d42"); stars(g, t, 80, 0.7);
        g.globalCompositeOperation = "lighter";
        for (const [y0, c, al, k] of [[104, "#3df58f", 1, 0], [90, "#2fd6b0", 0.7, 2.4], [74, "#a45cf0", 0.62, 4.4]]) {
          for (let x = L - 6; x < R + 6; x += 4) {
            const u = x * 0.018 + k, y = y0 + 22 * Math.sin(u + t * 0.32) + 12 * Math.sin(u * 2.3 - t * 0.45), h = 66 + 30 * Math.sin(u * 1.7 + t * 0.5) + 14 * Math.sin(x * 0.21 + t * 1.3), a = al * (0.2 + 0.17 * Math.sin(x * 0.11 + t * 0.8 + k) + 0.1 * Math.sin(x * 0.37 - t));
            if (a <= 0) continue;
            const q = g.createLinearGradient(0, y - h, 0, y + 20);
            q.addColorStop(0, rgba(c, 0)); q.addColorStop(0.72, rgba(c, a)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.fillRect(x, y - h, 4.6, h + 20);
          }
        }
        g.globalCompositeOperation = "source-over"; hills(g, 190, "#0a1826", 1, 9); hills(g, 207, "#050c16", 1.9, 7);
        return s.v("aurora_b", { direction: s.dir(s.lat < 0 ? 180 : 0) });
      },
    },
    iss: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47");
        const x = 232, y = 137, r = 74, e = s.e, p = s.live ? clamp((s.now - e.start) / (e.end - e.start)) : loop(t, 10);
        disc(g, x, y, r, "#232c6c"); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); stars(g, t, 50, 0.6, { x: x - r, y: y - r, w: r * 2, h: r * 2, seed: 5 }); g.restore();
        [1, 0.66, 0.33].forEach((k) => ring(g, x, y, r * k, "rgba(255,255,255,.3)", 1, k < 1 ? [2, 4] : []));
        /* The sky from below: north up, east on the left */
        const c = s.points; [[c[0], 0, -r - 5], [c[4], 0, r + 12], [c[2], -r - 11, 4], [c[6], r + 11, 4]].forEach(([w, a, b]) => txt(g, w, x + a, y + b, 11.5, { al: "center", w: 500 }));
        const P = ([az, el]) => [x - r * (1 - el / 90) * sin(az), y - r * (1 - el / 90) * cos(az)], A = P(e.from), M = P(e.top), B = P(e.to), k = clamp((e.max - e.start) / Math.max(1, e.end - e.start), 0.2, 0.8);
        /* A curve through the three known points */
        const C = [0, 1].map((i) => (M[i] - (1 - k) ** 2 * A[i] - k * k * B[i]) / (2 * k * (1 - k))), q = (u) => [0, 1].map((i) => (1 - u) ** 2 * A[i] + 2 * u * (1 - u) * C[i] + u * u * B[i]), pts = [];
        for (let u = 0; u <= 1.001; u += 0.04) pts.push(q(u));
        line(g, pts, "rgba(255,255,255,.5)", 1.4, [3, 4]); line(g, [...pts.filter((_, i) => i / 25 <= p), q(p)], "#ffd86b", 2.4);
        const o = q(p), o2 = q(Math.min(1, p + 0.02)), o1 = q(Math.max(0, p - 0.02));
        glow(g, ...o, 24, "#fff2c0", 0.5); station(g, ...o, 38, Math.atan2(o2[1] - o1[1], o2[0] - o1[0]) + PI / 2, t, loop(t, 3));
        const now = p < 0.12 ? 0 : p > 0.9 ? 2 : Math.abs(p - k) < 0.16 ? 1 : -1;
        [["label_rises", e.start, s.dir(e.from[0])], ["label_top", e.max, `${Math.round(e.top[1])}°`], ["label_fades", e.end, s.dir(e.to[0])]].forEach(([w, m, d], i) => {
          txt(g, s.time(m), 16, 98 + i * 41, 16, { w: 500, c: i === now ? "#ffd86b" : "#fff" }); txt(g, `${s.v(w)}, ${d}`, 16, 114 + i * 41, 11.5);
        });
        return s.v("iss_a");
      },
      /* A light crosses your sky, then a lens opens on the station itself */
      effect(g, t, s) {
        const d = 26, q = loop(t, d) * d, p = q < 7 ? (q / 7) * 0.5 : q < 21 ? 0.5 : 0.5 + ((q - 21) / 5) * 0.5, open = ease((q - 6) / 1.8) * (1 - ease((q - 20) / 1.6));
        const at = (k) => [lerp(L - 20, R + 20, k), 190 - Math.sin(clamp(k, 0, 1) * PI) * 92];
        if (open < 1) {
          fillBg(g, "#0a1034", "#4a4a90"); stars(g, t, 80, 0.7);
          const a = []; for (let i = 0; i <= 26; i++) a.push(at(p - i * 0.013));
          for (let i = 0; i < 26; i++) line(g, [a[i], a[i + 1]], `rgba(255,244,205,${(0.7 * (1 - i / 26) ** 1.6).toFixed(3)})`, 3 * (1 - i / 30));
          glow(g, ...a[0], 26, "#fff4cf", 0.9); disc(g, ...a[0], 3.4, "#fff"); veil(g, t, s.cloud); hills(g, 196, "#1a1c48", 1.3, 8); hills(g, 210, "#0c0e28", 2, 6);
        }
        if (open > 0) {
          const [ox, oy] = at(0.5), far = Math.hypot(Math.max(ox - L, R - ox), H - T) + 10, z = clamp((q - 6) / 15), r = far * open ** 1.5;
          g.save(); g.beginPath(); g.arc(ox, oy, r, 0, TAU); g.clip();
          orbitView(g, t, z);
          const sx = lerp(128, 222, z), sy = 121 + Math.sin(t * 0.5) * 2.5;
          glow(g, sx, sy, 110, "#9fc4ff", 0.12);
          station(g, sx, sy, 164, -0.16 + z * 0.1 + Math.sin(t * 0.3) * 0.015, t, loop(t, 6.5));
          g.restore();
          if (open < 1) { ring(g, ox, oy, r, "rgba(255,244,205,.9)", 2); ring(g, ox, oy, r + 4, "rgba(255,244,205,.25)", 4); }
        }
        return s.v(open > 0.5 ? "iss_orbit" : "iss_ground");
      },
    },
    season: {
      diagram(g, t, s) {
        fillBg(g, "#2667a8", "#a6d2f1");
        const by = 180, lat = Math.abs(s.lat), high = (d) => clamp(90 - Math.abs(lat - d), 0, 90), name = [["winter", -23.44], ["spring", 0], ["summer", 23.44]], me = s.e.name === "autumn" ? 1 : name.findIndex(([n]) => n === s.e.name);
        const hs = name.map(([, d]) => high(d)), top = Math.max(60, ...hs), w = [74, 112, 146], P = (i, k) => [170 - Math.cos(k * PI) * w[i], by - Math.sin(k * PI) * hs[i] * (112 / top)];
        g.fillStyle = "#143a5e"; g.fillRect(L, by, R - L, H - by);
        [0, 1, 2].forEach((i) => { const q = []; for (let k = 0; k <= 1.001; k += 0.04) q.push(P(i, k)); line(g, q, i === me ? "#ffd45e" : "rgba(255,255,255,.6)", i === me ? 2.6 : 1.3, i === me ? [] : [4, 4]); });
        paintSun(g, ...P(me, lerp(0.04, 0.96, loop(t, 7))), 10); g.fillStyle = "#143a5e"; g.fillRect(L, by + 0.5, R - L, 12); line(g, [[L, by], [R, by]], "#fff", 1);
        txt(g, s.day(s.e.t), 170, 202, 15, { al: "center", w: 500 }); txt(g, s.v("label_highest", { height: Math.round(hs[me]) }), 170, 218, 12, { al: "center" });
        return s.v("season_a");
      },
      effect(g, t, s) {
        fillBg(g, "#070a22", "#1a2050"); stars(g, t, 70, 0.6);
        /* Starts at this event and goes once around the year, counterclockwise as seen from the north */
        const cx = 170, cy = 138, at = [PI / 2, 0, PI * 1.5, PI][s.e.quarter], u = loop(t, 24), p = at - ease(u * 1.35) * TAU, x = cx + 122 * Math.cos(p), y = cy + 44 * Math.sin(p), z = 15 + 5 * Math.sin(p);
        g.strokeStyle = "rgba(255,255,255,.28)"; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy, 122, 44, 0, 0, TAU); g.stroke(); g.setLineDash([]);
        const E = () => {
          g.save(); g.translate(x, y); line(g, [[-z * 0.62, -z * 1.4], [z * 0.62, z * 1.4]], "rgba(255,255,255,.7)", 1.4); disc(g, 0, 0, z, "#14284f"); g.beginPath(); g.arc(0, 0, z, 0, TAU); g.clip();
          const a = Math.atan2(cy - y, cx - x), q = g.createLinearGradient(-z * 0.25, 0, z * 0.35, 0);
          g.rotate(a); q.addColorStop(0, "rgba(79,155,224,0)"); q.addColorStop(1, "#5aa9ec"); g.fillStyle = q; g.fillRect(-z, -z, z * 2, z * 2); g.rotate(-a);
          disc(g, -z * 0.2, -z * 0.4, z * 0.34, "rgba(121,192,138,.75)"); disc(g, z * 0.35, z * 0.3, z * 0.26, "rgba(121,192,138,.75)"); g.restore();
        };
        if (Math.sin(p) < 0) E(); paintSun(g, cx, cy, 20); if (Math.sin(p) >= 0) E();
        /* Name the point of the year as Earth passes it */
        const turn = ease(u * 1.35) * 4, q = Math.round(turn), near = clamp(1.6 - Math.abs(turn - q) * 6), order = ["spring", "summer", "autumn", "winter"];
        g.globalAlpha = near; txt(g, s.v(`ev_season_${order[(order.indexOf(s.e.name) + q) % 4]}`), clamp(x, 70, 270), y > cy ? 218 : y < cy - 20 ? y - z * 1.4 - 7 : y + z * 1.4 + 15, 12, { al: "center", w: 500 }); g.globalAlpha = 1;
        return s.v({ spring: "season_equal", autumn: "season_equal", summer: "season_longest", winter: "season_shortest" }[s.e.name]);
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Cloud cover for weather states, used when the forecast has no percentage */
  const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
  /* Rough activity (Kp) needed to see the northern lights, from the distance to the magnetic pole */
  function kpNeeded(lat, lon) {
    const m = Math.asin(sin(lat) * sin(80.7) + cos(lat) * cos(80.7) * cos(lon + 72.7)) / RAD;
    return clamp(Math.round((66.5 - Math.abs(m)) / 2.05 + 0.5), 1, 9);
  }
  /* The next space station pass from a sensor with an N2YO `passes` list */
  function nextPass(list, now) {
    const e = (Array.isArray(list) ? list : []).map((p) => ({ start: p.startUTC * 1000, max: p.maxUTC * 1000, end: p.endUTC * 1000, from: [+p.startAz, +p.startEl || 0], top: [+p.maxAz, +p.maxEl], to: [+p.endAz, +p.endEl || 0] }))
      .filter((p) => p.end > now && p.start && !p.top.concat(p.from, p.to).some(Number.isNaN)).sort((p, q) => p.start - q.start)[0];
    return e ? { id: "iss", uid: `iss-${e.start}`, t: e.start, ...e } : null;
  }
  /* now: happening. night: the effect. near: the diagram opens by itself. soon: only the bar. */
  const EFFECT_LEAD = { iss: 10 * MIN, shine: 2 * HOUR, solar: 10 * HOUR, season: 0 }, NEAR = { iss: HOUR, shine: 10 * HOUR };
  function phaseOf(e, now, c) {
    if (now > e.end + (e.id === "iss" ? MIN : 0)) return null;
    if (now >= e.start) return "now";
    const left = e.start - now, ahead = Math.min(+c.event_days || 0, AHEAD[e.id] ?? 999) * DAY;
    if (left <= (EFFECT_LEAD[e.id] ?? 12 * HOUR)) return "night";
    if (left <= Math.min(ahead, NEAR[e.id] ?? (+c.diagram_days || 0) * DAY)) return "near";
    return left <= ahead ? "soon" : null;
  }
  const modeOf = (c, id) => (c.events || {})[id] || "both";
  /* The event to show, with its phase */
  function pickEvent(list, now, c) {
    const score = { now: 4, night: 3, near: 2, soon: 1 };
    return list.filter((e) => modeOf(c, e.id) !== "off").map((e) => ({ e, phase: phaseOf(e, now, c) })).filter((q) => q.phase)
      .sort((p, q) => score[q.phase] - score[p.phase] || RANK[q.e.id] - RANK[p.e.id] || p.e.start - q.e.start)[0] || null;
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;transition:none;background:${GROUND};background-clip:padding-box;color:#fff;--dim:rgba(255,255,255,.82)}
    .scene{position:relative;overflow:hidden;display:block}
    canvas{display:block;width:100%}
    .hd{position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;gap:12px;padding:14px 16px 0;pointer-events:none}
    .hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:1.45;color:var(--dim)}
    .big{font-size:24px;font-weight:500;line-height:1.25;letter-spacing:-.01em;margin-top:1px}
    .num{font-size:20px;font-weight:500;line-height:1.5;margin-top:1px}
    #ev{cursor:pointer}#ev .big{font-size:20px;margin:0}#ev .sub{color:#fff}#ev.one{cursor:default}
    .dots{position:absolute;right:14px;top:12px;display:flex;gap:5px}.dots i{width:6px;height:6px;border-radius:3px;background:#fff;opacity:.4}.dots i.on{opacity:1}
    .low .dots{top:auto;bottom:10px}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:10px 16px 14px}
    .fields div{font-size:15px;font-weight:500;line-height:1.35;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    ha-icon{--mdc-icon-size:20px;display:inline-flex;flex:none}ha-icon:not(:defined){display:none}
    .fields ha-icon{--mdc-icon-size:16px;vertical-align:-3px;margin-right:5px}
    .fields i{display:inline-block;width:12px;height:3px;border-radius:2px;background:#8f9bff;vertical-align:3px;margin-right:5px}
    .month{border-top:1px solid rgba(255,255,255,.14)}
    .month button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
    .month button:focus-visible{outline:2px solid #8fd0ff;outline-offset:-2px}
    .row{display:flex;justify-content:space-between;padding:0 6px;font-size:13px;line-height:1.45}
    .row button{display:flex;align-items:center;min-height:44px;padding:0 10px;border-radius:10px;color:var(--dim)}.row button:last-child{text-align:right}.row .on{color:#ffd86b}
    #strip{cursor:pointer;touch-action:pan-y}
    .reel{position:relative;display:flex;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:0 6px 6px}.reel::-webkit-scrollbar{display:none}.reel.big{padding-top:8px}
    .reel button{flex:0 0 var(--cell);scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;padding:8px 0;border-radius:14px}
    .reel canvas{width:var(--size);height:var(--size);margin:9px 0 10px;border-radius:50%;transition:transform .18s,box-shadow .18s}
    .reel button[aria-current=true]{background:rgba(255,255,255,.09)}
    .reel button[aria-current=true] canvas{transform:scale(1.1);box-shadow:0 0 0 2.5px ${GROUND},0 0 0 4.2px #ffd86b,0 0 16px 4px rgba(246,236,203,.28)}
    .reel span{font-size:12px;line-height:1.3;color:var(--dim);white-space:nowrap}.reel b{font-size:13px;font-weight:500;line-height:1.3;white-space:nowrap}
    .reel i{display:flex;gap:3px;height:6px;margin-top:4px}.reel u{width:6px;height:6px;border-radius:3px}
    .big span{display:grid;place-items:center;min-height:2.6em;font-size:13px;color:#fff;white-space:normal;text-align:center}
    .nav{display:flex;align-items:center;gap:8px;padding:2px 12px 12px}
    .nav .ar{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:26px;background:rgba(255,255,255,.1);touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
    .nav .ar:active{background:rgba(255,255,255,.24)}.nav .ar:disabled{opacity:.3;cursor:default}
    .nav path{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
    #mid{flex:1;min-width:0;min-height:60px;display:flex;flex-direction:column;justify-content:center;text-align:center;border-radius:12px}
    #mid b{font-size:16px;font-weight:500;line-height:1.35}#mid span{font-size:13px;line-height:1.4;color:var(--dim);text-wrap:balance}
    .bar{display:flex;flex-wrap:wrap;align-items:center;gap:0 10px;width:100%;box-sizing:border-box;margin:0;border:0;padding:8px 14px 8px 16px;font:inherit;font-size:14px;line-height:1.45;text-align:left;cursor:pointer}
    .bar ha-icon{margin:-2px -2px -2px 0}
    .bar b{font-weight:500}.bar span{font-size:13px;margin-left:auto;text-align:right}
    .bar svg{flex:none;transition:transform .2s}.bar[aria-expanded=true] svg{transform:rotate(180deg)}
    .bar path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .wiki{border-top:1px solid rgba(255,255,255,.14)}
    .wiki a{display:flex;align-items:center;gap:8px;min-height:42px;box-sizing:border-box;padding:8px 16px;font-size:13px;line-height:1.45;color:var(--dim);text-decoration:none}
    .wiki a+a{padding-top:0}.wiki ha-icon{--mdc-icon-size:18px}.wiki span{min-width:0}.wiki b{flex:none;margin-left:auto;font-weight:500;color:#b9c4ff}
    .wiki a:hover{color:#fff}.wiki a:hover b{text-decoration:underline}
    :focus-visible{outline:2px solid #8fd0ff;outline-offset:-2px}
    @media (prefers-reduced-motion:reduce){.bar svg,.reel canvas{transition:none}}
  `;
  const ARROW = (id, d) => `<button class="ar" id="${id}" type="button"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="${d}"/></svg></button>`;
  const BODY = `<ha-card>
    <button class="bar" id="bar" hidden></button>
    <div class="scene" id="ev" hidden tabindex="0"><canvas></canvas><div class="hd"><div><div class="big"></div><div class="sub"></div><div class="sub note"></div></div></div><div class="dots" aria-hidden="true"><i></i><i></i></div></div>
    <div class="scene" id="hz" role="img"><canvas></canvas><div class="hd"></div></div>
    <div class="fields" id="fields"></div>
    <div class="month" id="mo"><div class="row" id="dates"></div><canvas id="strip" tabindex="0" role="slider"></canvas><div class="reel" id="reel" role="group"></div>
      <div class="nav">${ARROW("prev", "M14.5 5.5 8 12l6.5 6.5")}<button id="mid" type="button" aria-live="polite"></button>${ARROW("next", "M9.5 5.5 16 12l-6.5 6.5")}</div></div>
    <div class="wiki" id="wiki" hidden></div>
  </ha-card>`;
  /* Event searches are shared, so several cards on a dashboard don't repeat them */
  const SHARED = new Map();
  function shared(key, make) {
    if (!SHARED.has(key)) { if (SHARED.size > 60) SHARED.clear(); SHARED.set(key, make()); }
    return SHARED.get(key);
  }
  /* A black moon has a dark bar, so its dot is lighter */
  const DOT = (id) => (id === "black" ? "#9aa2d8" : COLORS[id]);
  const put = (n, html) => { if (n._html !== html) { n._html = html; n.innerHTML = html; } };

  class MaiHaLunarCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["bar", "ev", "hz", "fields", "mo", "wiki", "dates", "strip", "reel", "prev", "mid", "next"].map((k) => [k, root.getElementById(k)]));
      this._width = 0; this._night = 0; this._clock = 5; this._cache = {}; this._forecast = []; this._seen = true;
      const { bar, ev, dates, strip, reel, prev, mid, next } = this._$, key = (f) => (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } };
      bar.addEventListener("click", () => this._choose({ open: !this._view.open }));
      const flip = () => { if (this._view.both) this._choose({ open: true, side: this._view.side === "effect" ? "diagram" : "effect" }); };
      ev.addEventListener("click", flip); ev.addEventListener("keydown", key(flip));
      /* Moon phases: tap a night, or slide a finger along the month */
      const under = (e) => { const b = strip.getBoundingClientRect(); return Math.round((((e.clientX - b.left) / b.width) * this._width - 16) / this._gap()); };
      let from = null;
      strip.addEventListener("click", (e) => this._pickNight(under(e)));
      strip.addEventListener("pointerdown", (e) => { from = e.clientX; });
      strip.addEventListener("pointermove", (e) => { if (from !== null && e.buttons && Math.abs(e.clientX - from) > 5) { strip.setPointerCapture(e.pointerId); this._pickNight(under(e)); } });
      for (const k of ["pointerup", "pointercancel"]) strip.addEventListener(k, () => { from = null; });
      const keys = (e) => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (d) { e.preventDefault(); this._pickNight(this._night + d); } else if (e.key === "Escape") this._pickNight(0);
        return d;
      };
      strip.addEventListener("keydown", keys);
      reel.addEventListener("keydown", (e) => { if (keys(e)) reel.querySelectorAll("button")[this._night].focus({ preventScroll: true }); });
      const pick = (e) => { const b = e.target.closest("button"); if (b) this._pickNight(+b.dataset.i); };
      dates.addEventListener("click", pick); reel.addEventListener("click", pick);
      /* After a swipe without a tap the row also goes back by itself */
      reel.addEventListener("pointerdown", () => this._later());
      mid.addEventListener("click", () => this._pickNight(0));
      /* Arrows: tap for one step, hold to keep going */
      for (const [b, d] of [[prev, -1], [next, 1]]) {
        let ran = false;
        const go = () => { const was = this._night; ran = true; this._pickNight(was + d); if (this._night !== was) this._hold = setTimeout(go, this._config.month_style === "phases" ? 420 : 130); };
        b.addEventListener("pointerdown", () => { ran = false; clearTimeout(this._hold); this._hold = setTimeout(go, 450); });
        for (const k of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(k, () => clearTimeout(this._hold));
        b.addEventListener("click", () => { if (!ran) this._pickNight(this._night + d); ran = false; });
        b.addEventListener("contextmenu", (e) => e.preventDefault());
      }
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value && !list.includes(value)) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      check("preview_event", config.preview_event, ["none", ...EVENTS]);
      [].concat(config.fields || []).forEach((f) => check("fields", f, FIELDS));
      /* YAML reads a bare off as false */
      const events = Object.fromEntries(Object.entries(config.events || {}).map(([k, v]) => [k, v === false ? "off" : v]));
      Object.entries(events).forEach(([k, v]) => { check("events", k, EVENTS); check(`events.${k}`, v, MODES); });
      Object.keys(config.icons || {}).forEach((k) => check("icons", k, Object.keys(ICONS)));
      this._config = { ...DEFAULTS, ...config, events, texts: config.texts || {}, icons: config.icons || {} };
      this._cache = {}; this._manual = null; this._opened = 0; this._night = 0; this._reeled = null;
      this._subscribe();
      this._update();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      if (!old || old.connection !== hass.connection) this._subscribe();
      const c = this._config || {}, ids = [c.weather_entity, c.iss_entity, c.aurora_entity].filter(Boolean);
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return (c.horizon ? 6 : 1) + (c.month ? 2 : 0); }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

    static getStubConfig(hass) {
      const all = hass ? Object.values(hass.states) : [], find = (test) => (all.find(test) || {}).entity_id, out = {};
      const weather = withWeather(hass).weather_entity || find((s) => s.entity_id.startsWith("weather.")), aurora = find((s) => /^sensor\..*aurora/.test(s.entity_id)), iss = find((s) => s.entity_id.startsWith("sensor.") && Array.isArray((s.attributes || {}).passes));
      if (hass && hass.config && hass.config.location_name) out.name = hass.config.location_name;
      if (weather) out.weather_entity = weather;
      if (aurora) out.aurora_entity = aurora;
      if (iss) out.iss_entity = iss;
      return out;
    }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._io = new IntersectionObserver((l) => { const on = l[l.length - 1].isIntersecting; if (on && !this._seen) this._opened = 0; this._seen = on; this._run(); });
      this._io.observe(this);
      this._still = matchMedia("(prefers-reduced-motion:reduce)");
      this._timer = setInterval(() => this._update(), MIN);
      this._subscribe();
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      clearInterval(this._timer); clearTimeout(this._back); clearTimeout(this._hold); cancelAnimationFrame(this._raf);
      this._raf = 0;
      this._unsubscribe();
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock. Home Assistant never sets it. */
    get _now() { return this.previewNow || Date.now(); }

    _place() {
      const c = this._config, h = this._hass.config || {}, num = (v) => (v === "" || v === null || v === undefined || Number.isNaN(+v) ? null : +v);
      const lat = num(c.latitude), lon = num(c.longitude), own = lat !== null && lon !== null;
      return { lat: own ? lat : h.latitude, lon: own ? lon : h.longitude, tz: c.time_zone || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone, name: c.name || h.location_name || "", title: c.show_header ? String(c.name || "").trim() : "" };
    }
    _once(name, key, make) {
      const old = this._cache[name];
      if (old && old.key === key) return old.value;
      const value = make();
      this._cache[name] = { key, value };
      return value;
    }

    /* Hourly forecast, for the clouds */
    _subscribe() {
      const id = this._config && this._config.weather_entity, c = this._hass && this._hass.connection;
      if (!this.isConnected || !id || !c || !c.subscribeMessage) { if (this._feed && !id) this._unsubscribe(); return; }
      if (this._feed && this._feed.id === id && this._feed.c === c) return;
      this._unsubscribe();
      const feed = this._feed = { id, c };
      feed.stop = c.subscribeMessage((m) => {
        if (this._feed !== feed) return;
        this._forecast = ((m && m.forecast) || []).map((f) => ({ t: Date.parse(f.datetime), v: typeof f.cloud_coverage === "number" ? f.cloud_coverage : CLOUDS[f.condition] })).filter((f) => f.t && f.v !== undefined);
        this._update();
      }, { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: id });
      /* Some weather services have no hourly forecast: the current state is used instead */
      if (feed.stop && feed.stop.catch) feed.stop.catch(() => {});
    }
    _unsubscribe() {
      const f = this._feed;
      this._feed = null; this._forecast = [];
      if (f && f.stop) Promise.resolve(f.stop).then((stop) => typeof stop === "function" && stop()).catch(() => {});
    }
    /* Cloud cover in percent at a time, or null when unknown */
    _cloudAt(t) {
      const c = this._config, s = c.weather_entity && this._hass.states[c.weather_entity];
      if (!s) return null;
      if (Math.abs(t - this._now) < 45 * MIN) { const v = (s.attributes || {}).cloud_coverage; return typeof v === "number" ? v : CLOUDS[s.state] ?? null; }
      const f = this._forecast.reduce((p, q) => (!p || Math.abs(q.t - t) < Math.abs(p.t - t) ? q : p), null);
      return f && Math.abs(f.t - t) < 1.6 * HOUR ? f.v : null;
    }

    _aurora(now, p, n, force) {
      const c = this._config, s = c.aurora_entity && this._hass.states[c.aurora_entity], v = s ? parseFloat(s.state) : NaN, percent = s ? /%/.test((s.attributes || {}).unit_of_measurement || "") : false;
      if (Number.isNaN(v) && !force) return null;
      const max = percent ? 100 : 9, needed = +c.aurora_from || (percent ? 20 : kpNeeded(p.lat, p.lon)), level = Number.isNaN(v) ? Math.min(9, needed + 1) : v;
      if (level < needed && !force) return null;
      const dark = sunEl(now, p.lat, p.lon) < -6, start = dark ? now - MIN : n.dusk && n.dusk > now ? n.dusk : now + 6 * HOUR;
      return { id: "aurora", uid: `aurora-${Math.round(n.mid / DAY)}`, t: start, start, end: Math.max(start + HOUR, n.dawn || 0), level, max, needed, percent, south: p.lat < 0 };
    }

    /* Everything the drawings need that is not worth calculating on each frame */
    _enrich(e, p) {
      if (e.ready) return e;
      const { lat, lon, tz } = p;
      if (e.id === "solar") {
        const pad = (e.end - e.start) * 0.17, a = e.start - pad, b = e.end + pad;
        e.curve = [];
        for (let i = 0; i <= 90; i++) { const t = lerp(a, b, i / 90), q = bite(t, lat, lon); e.curve.push({ t, clear: clearSky(q.el), covered: q.covered }); }
      }
      if (e.id === "blue") {
        const q = parts(e.t, tz), days = new Date(Date.UTC(q.year, q.month, 0)).getUTCDate();
        e.month = { days, first: (new Date(Date.UTC(q.year, q.month - 1, 1)).getUTCDay() + 6) % 7, a: parts(e.first, tz).day, b: q.day, ages: Array.from({ length: days }, (_, i) => moonAge(wallTime(q.year, q.month, i + 1, 21, tz))) };
      }
      if (e.id === "meteor") {
        const n = e.night, a = Math.floor((n.dusk || n.mid - 5 * HOUR) / HOUR) * HOUR, b = n.dawn || n.mid + 5 * HOUR;
        e.hours = [];
        for (let t = a; t <= b; t += HOUR) e.hours.push({ t, rate: Math.max(e.rate(t), e.rate(t + 30 * MIN)) });
      }
      if (e.id === "pair") {
        const at = (n, t) => { const Q = centuries(t), g = planetGeo(n, Q); return look(t, lat, lon, equator(g, g.au * AU, Q)); };
        e.path = [];
        for (let d = -4; d <= 4; d += 0.5) {
          const t = e.t + d * DAY, [x, y] = offset(at(e.planets[0], t), at(e.planets[1], t)), q = { t, x, y };
          /* Only the days when both fit in the view */
          if (Math.hypot(x, y) < 1.75 || Math.abs(d) <= 0.5) e.path.push(q);
          if (d === 0) e.path.mid = q;
        }
      }
      if (e.id === "season") e.name = (lat >= 0 ? ["spring", "summer", "autumn", "winter"] : ["autumn", "winter", "spring", "summer"])[e.quarter];
      e.ready = true;
      return e;
    }

    /* The next time an event happens, for the preview */
    _preview(id, now, p, n) {
      if (id === "aurora") return this._aurora(now, p, n, true);
      if (id === "iss") {
        const c = this._config, s = c.iss_entity && this._hass.states[c.iss_entity], real = s && nextPass((s.attributes || {}).passes, now), t = (n.dusk || n.mid) + 50 * MIN;
        return real || { id, uid: "iss-sample", t, start: t, max: t + 170e3, end: t + 330e3, from: [258, 10], top: [338, 62], to: [74, 12] };
      }
      return shared(["preview", id, p.lat, p.lon, p.tz, dayNumber(now, p.tz)].join(), () => {
        for (let a = now; a < now + 2600 * DAY; a += 200 * DAY) { const e = findEvents(a, a + 200 * DAY, p.lat, p.lon, p.tz, [id]).find((q) => q.end > now); if (e) return e; }
        return null;
      });
    }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, ...vars) { return this._raw(k).replace(/\{(\w+)\}/g, (m, v) => { const o = vars.find((q) => q && v in q); return o ? o[v] : m; }); }
    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._lang();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _time(ms, tz) {
      if (ms === null || ms === undefined) return "-";
      const ap = this._ampm();
      return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms);
    }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _km(v) { const mi = ((this._hass.config || {}).unit_system || {}).length === "mi"; return `${this._number(Math.round((mi ? v * 0.621371 : v) / 100) * 100)} ${mi ? "mi" : "km"}`; }
    _dir(az) { return this._raw(`dir_${["n", "ne", "e", "se", "s", "sw", "w", "nw"][Math.round(mod(az) / 45) % 8]}`); }

    /* `none` hides an icon */
    _icon(k) {
      const own = this._config.icons[k], name = own === undefined || own === null || own === "" ? ICONS[k] : own;
      return name && name !== "none" ? `<ha-icon icon="${esc(name)}" aria-hidden="true"></ha-icon>` : "";
    }

    /* Values that can be used inside the texts of an event */
    _vars(e, p) {
      const time = (t) => this._time(t, p.tz), v = { name: p.name, start: time(e.start), end: time(e.end), date: this._day(e.t, p.tz), time: time(e.t), minutes: Math.round((e.end - e.start) / MIN) };
      if (e.rise) v.moonrise = time(e.rise);
      if (e.az !== undefined) v.direction = this._dir(e.az);
      if (e.id === "lunar") v.total_end = time(e.u3);
      if (e.id === "meteor") { v.shower = this._raw(`shower_${e.shower}`); v.rate = Math.max(5, Math.round(e.best / 5) * 5); v.moon_lit = Math.round(e.lit * 100); }
      if (e.id === "pair") { v.planet1 = this._raw(`planet_${e.planets[0]}`); v.planet2 = this._raw(`planet_${e.planets[1]}`); v.separation = this._number(e.sep, 1); }
      if (e.id === "occ") v.planet = this._raw(`planet_${e.planet}`);
      if (e.id === "iss") { v.from = this._dir(e.from[0]); v.to = this._dir(e.to[0]); v.height = Math.round(e.top[1]); }
      if (e.id === "aurora") { const u = e.percent ? "%" : ""; v.level = this._number(e.level, 1) + u; v.needed = this._number(e.needed) + u; }
      return v;
    }
    _title(e, v) { return this._tr(e.id === "lunar" ? `ev_lunar_${e.total ? "total" : "partial"}` : e.id === "season" ? `ev_season_${e.name}` : e.id === "aurora" && e.south ? "ev_aurora_south" : `ev_${e.id}`, v); }

    _countdown(e, phase, now, p, v) {
      const tz = p.tz, at = e.allDay ? e.t : e.start, days = dayNumber(at, tz) - dayNumber(now, tz), h = parts(at, tz).hour, left = Math.ceil((e.start - now) / MIN);
      if (this._config.preview_event !== "none") return this._raw("bar_preview");
      if (e.id === "aurora") return this._tr("aurora_a", v);
      if (e.allDay && days === 0) return this._tr("bar_all_day", v);
      if (phase === "now") return this._tr("bar_now", v);
      if (left <= 60) return this._tr("bar_soon", { minutes: left }, v);
      if (days === 0 || (days === 1 && h < 6 && parts(now, tz).hour >= 12)) return this._tr(h >= 18 ? "bar_evening" : h < 6 ? "bar_tonight" : "bar_today", v);
      const rel = this._inDays(days);
      return this._tr("bar_days", { in: rel[0].toUpperCase() + rel.slice(1), date: `${this._day(at, tz)}, ${this._time(at, tz)}` }, v);
    }

    _inDays(days) { return new Intl.RelativeTimeFormat(this._lang(), { numeric: "auto" }).format(days, "day"); }

    /* ---- Choices on the card itself, forgotten after five minutes ---- */
    _choose(o) {
      this._manual = { uid: this._view.e && this._view.e.uid, open: this._view.open, side: this._view.side, ...o };
      this._opened = 0;
      this._later();
      this._update();
    }
    /* A night of the month, or a phase in the third style. 0 is where it starts. */
    _pickNight(i) { this._night = clamp(i, 0, (this._config.month_style === "phases" ? this._view.month.phases.length : 30) - 1); this._later(); this._update(); }
    _later() { clearTimeout(this._back); this._back = setTimeout(() => { this._manual = null; this._night = 0; this._reeled = null; this._update(); }, 5 * MIN); }
    _gap() { return (this._width - 32) / 29; }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, now = this._now, p = this._place(), { bar, ev, hz, fields, mo, wiki } = this._$;
      if (typeof p.lat !== "number" || typeof p.lon !== "number") return;
      const place = `${p.lat},${p.lon},${p.tz}`, n = this._once("night", `${place},${Math.floor(now / MIN)}`, () => night(now, p.lat, p.lon));
      const m = moon(now, p.lat, p.lon), next = this._once("times", `${place},${Math.floor(now / MIN)}`, () => moonTimes(now, now + 50 * HOUR, p.lat, p.lon));
      const rise = (next.find((q) => q.up) || {}).t ?? null, set = (next.find((q) => !q.up) || {}).t ?? null, up = m.el > HORIZON;
      const base = { name: p.name, time: this._time(now, p.tz), moonrise: this._time(rise, p.tz), moonset: this._time(set, p.tz), moon_lit: Math.round(m.lit * 100) };

      /* Which event, and what to show of it */
      const day = dayNumber(now, p.tz), far = c.month && c.month_style === "phases" ? 95 : 30, ahead = Math.max(far + 4, Math.min(90, +c.event_days || 0) + 2), known = shared(["events", place, day, ahead].join(), () => findEvents(now - 2 * DAY, now + ahead * DAY, p.lat, p.lon, p.tz));
      const live = [], iss = c.iss_entity && this._hass.states[c.iss_entity];
      if (iss) { const e = nextPass((iss.attributes || {}).passes, now - MIN); if (e) live.push(e); }
      const aurora = this._aurora(now, p, n);
      if (aurora) live.push(aurora);
      let hit = pickEvent([...live, ...known], now, c);
      const trial = c.preview_event && c.preview_event !== "none" ? this._preview(c.preview_event, now, p, n) : null;
      if (trial) hit = { e: trial, phase: phaseOf(trial, now, c) === "now" ? "now" : "night" };
      const view = this._view = { open: false, now, p, m };
      if (hit) {
        const e = this._enrich(hit.e, p), mode = trial && modeOf(c, e.id) === "off" ? "both" : modeOf(c, e.id), tonight = hit.phase === "now" || hit.phase === "night", mine = this._manual && this._manual.uid === e.uid ? this._manual : null;
        const auto = mode === "both" ? (tonight ? "effect" : "diagram") : mode;
        Object.assign(view, { e, phase: hit.phase, both: mode === "both", open: mine ? mine.open : tonight || (hit.phase === "near" && mode !== "effect"), side: mine && mode === "both" ? mine.side : auto, vars: { ...this._vars(e, p) } });
      }

      bar.hidden = !(view.e && c.event_bar);
      if (view.e) {
        const title = this._title(view.e, view.vars), bg = !c.event_color || c.event_color === "event" ? COLORS[view.e.id] : toHexColor(c.event_color, COLORS[view.e.id]);
        bar.style.background = bg; bar.style.color = inkOn(bg); bar.setAttribute("aria-expanded", view.open);
        put(bar, `${this._icon(view.e.id)}<b>${esc(title)}</b><span>${esc(this._countdown(view.e, view.phase, now, p, view.vars))}</span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>`);
        view.title = title;
      }
      ev.hidden = !view.open;
      if (view.open) {
        ev.className = `scene${view.both ? "" : " one"}${view.e.id === "solar" && view.side === "diagram" ? " low" : ""}`;
        if (view.both) ev.setAttribute("role", "button"); else ev.setAttribute("role", "img");
        ev.querySelector(".dots").hidden = !view.both;
        ev.querySelectorAll(".dots i").forEach((d, i) => { d.className = (i === 0) === (view.side === "diagram") ? "on" : ""; });
        const cloudy = this._cloudAt(Math.max(now, view.e.start));
        view.cloud = c.clouds && view.side === "effect" && !trial ? cloudy : null;
        put(ev.querySelector(".note"), view.cloud !== null && view.cloud >= 60 ? esc(this._tr("cloud_note", { clouds: Math.round(view.cloud) })) : "");
        if (this._showing !== view.e.uid + view.side) { this._showing = view.e.uid + view.side; this._opened = 0; this._clock = 0.6; }
      } else this._showing = null;

      const horizon = c.horizon && !(view.open && c.event_view === "replace");
      hz.hidden = !horizon; view.horizon = horizon;
      const phase = this._raw(moonPhase(m.age)), detail = this._tr(rise === null && set === null ? (up ? "detail_always_up" : "detail_always_down") : up ? (set === null ? "detail_always_up" : "detail_up") : rise === null ? "detail_always_down" : "detail_down", base);
      if (horizon) {
        /* Without a title the whole first line goes, and the card gets shorter by as much */
        const head = p.title;
        put(hz.querySelector(".hd"), `<div>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(phase)}</div><div class="sub">${esc(detail)}</div></div>`
          + `<div>${head ? `<div class="sub">${esc(base.time)}</div>` : ""}<div class="num">${base.moon_lit}%</div><div class="sub">${esc(this._raw("lit"))}</div></div>`);
        hz.setAttribute("aria-label", `${phase}, ${base.moon_lit}% ${this._raw("lit")}, ${detail}`);
        view.sky = this._once("sky", `${place},${Math.round(n.mid / HOUR)}`, () => this._skyData(n, p));
        view.n = n;
      }

      const list = c.fields || [];
      fields.hidden = !list.length;
      if (list.length) put(fields, list.map((f) => `<div><span>${c.field_icons || c.icons[f] ? this._icon(f) : ""}${f === "dark" ? "<i></i>" : ""}${esc(this._raw(`field_${f}`))}</span>${esc(this._field(f, now, p, m, n, rise, set))}</div>`).join(""));

      mo.hidden = !c.month;
      if (c.month) {
        view.month = this._once("month", `${place},${day}`, () => this._monthData(now, p));
        view.marks = this._once("marks", `${place},${day}`, () => known.filter((e) => modeOf(c, e.id) !== "off").map((e) => ({ e, i: dayNumber(e.allDay ? e.t : e.start, p.tz) - day })).filter((q) => q.i >= 0 && q.i < far));
        this._monthText(view, p);
      }

      /* Events of the night you picked, or the one in the bar */
      const picked = this._night && view.marks ? view.marks.filter((q) => q.i === view.night).map((q) => q.e) : [], about = picked.length ? picked : view.e && (c.event_bar || view.open) ? [view.e] : [];
      const links = c.wiki ? about.map((e) => wikiPage(e, this._lang())).filter(Boolean) : [];
      wiki.hidden = !links.length;
      put(wiki, links.map((q) => `<a href="${q.url}" target="_blank" rel="noopener noreferrer">${this._icon("wiki")}<span>${esc(this._tr("wiki_link", q))}</span><b>${q.short}</b></a>`).join(""));
      this._bake(view);
      this._paint(view);
      this._run();
    }

    _field(f, now, p, m, n, rise, set) {
      /* Times never break in the middle, a range may break after its hyphen */
      const time = (t) => this._time(t, p.tz).replace(/\s/g, "\u00a0");
      /* The weekday when it is not the coming night. Sunday in full: "Sun 07:20" would read as the sun. */
      const weekday = (t) => { const d = this._day(t, p.tz, { weekday: "short" }); return d === "Sun" ? "Sunday" : d; }, soon = (t) => (t === null ? "-" : t - now > 18 * HOUR ? `${weekday(t)} ${time(t)}` : time(t));
      const slow = (name, make) => this._once(name, `${p.lat},${p.lon},${Math.floor(now / (10 * MIN))}`, make);
      switch (f) {
        case "moonrise": return soon(rise);
        case "moonset": return soon(set);
        case "dark": { const d = slow("dark", () => darkSky(now, p.lat, p.lon)); return d ? `${time(d.start)}-\u200b${time(d.end)}` : this._raw("dark_none"); }
        case "highest": {
          const t = slow("highest", () => { const g = (x) => moonEl(x + 5 * MIN, p.lat, p.lon) - moonEl(x - 5 * MIN, p.lat, p.lon); return (changes(g, now, now + 26 * HOUR, 30 * MIN).find((q) => !q.up) || {}).t; });
          return t ? `${soon(t)}, ${Math.round(moonEl(t, p.lat, p.lon))}°` : "-";
        }
        case "elevation": return `${this._number(m.el, 1)}°`;
        case "azimuth": return `${Math.round(m.az)}° ${this._points()[Math.round(m.az / 45) % 8]}`;
        case "distance": return this._km(m.km);
        case "age": return this._tr("age_days", { days: this._number(slow("age", () => (now - phases(now - 31 * DAY, now, 0).pop()) / DAY), 1) });
        case "new": case "full": { const t = this._once(f, `${dayNumber(now, p.tz)}`, () => phases(now, now + 32 * DAY, f === "new" ? 0 : 180)[0]); return `${this._day(t, p.tz)}, ${time(t)}`; }
        case "sunset": return time(n.set);
        case "sunrise": return time(n.rise);
        case "clouds": { const v = this._cloudAt(now); return v === null ? "-" : `${Math.round(v)}%`; }
        default: return "";
      }
    }
    _points() { const l = this._raw("points").split(","); return l.length === 8 ? l : TEXTS.en.points.split(","); }

    _skyData(n, p) {
      const pts = [];
      for (let i = 0; i <= 144; i++) { const t = n.start + i * 10 * MIN, v = moon(t, p.lat, p.lon); pts.push({ t, moon: v.el, sun: v.sun, lit: v.lit }); }
      const f = (t) => (sunEl(t, p.lat, p.lon) < -18 && moonEl(t, p.lat, p.lon) < HORIZON ? 1 : -1), dark = [], cut = changes(f, n.start, n.end, 10 * MIN);
      cut.forEach((q, i) => { if (q.up) dark.push([q.t, cut[i + 1] ? cut[i + 1].t : n.end]); });
      return { pts, dark, times: moonTimes(n.start, n.end, p.lat, p.lon), peak: Math.max(...pts.map((q) => q.moon)) };
    }
    _monthData(now, p) {
      const q = parts(now, p.tz), nights = Array.from({ length: 30 }, (_, i) => { const t = wallTime(q.year, q.month, q.day + i, 21, p.tz), age = moonAge(t); return { t, age, lit: (1 - cos(age)) / 2 }; });
      const a = wallTime(q.year, q.month, q.day, 0, p.tz);
      const main = this._config.month_style === "phases" ? ["new", "first_quarter", "full", "last_quarter"].flatMap((id, k) => phases(a, a + 92 * DAY, k * 90).map((t) => ({ id, t, age: k * 90, lit: [0, 0.5, 1, 0.5][k], day: dayNumber(t, p.tz) - dayNumber(now, p.tz) }))).sort((x, y) => x.t - y.t) : null;
      return { nights, phases: main, fresh: phases(a, a + 31 * DAY, 0)[0], full: phases(a, a + 31 * DAY, 180)[0], q };
    }
    _monthText(view, p) {
      const { dates, strip, reel, prev, mid, next } = this._$, d = view.month, style = this._config.month_style, main = d.phases, list = main || d.nights, pos = this._night = Math.min(this._night, list.length - 1), at = list[pos];
      /* Dates never break in the middle */
      const long = (t) => this._day(t, p.tz, { weekday: "short", month: "short", day: "numeric" }).replace(/ /g, "\u00a0"), today = dayNumber(d.nights[0].t, p.tz);
      const dayOf = (i) => (main ? main[i].day : i), events = (i) => view.marks.filter((q) => q.i === dayOf(i)), names = (i) => events(i).map((q) => this._title(this._enrich(q.e, p), this._vars(q.e, p)));
      /* The exact day of new and full moon, even when the evening is already a bit past it */
      const phase = (q) => { const exact = [["moon_new", d.fresh], ["moon_full", d.full]].find(([, t]) => t && dayNumber(t, p.tz) === dayNumber(q.t, p.tz)); return this._raw(main ? `moon_${q.id}` : exact ? exact[0] : moonPhase(q.age)); };
      const read = (i) => [...names(i), `${phase(list[i])}, ${Math.round(list[i].lit * 100)}%`].join(", ");
      view.night = dayOf(pos);

      dates.hidden = !!main;
      put(dates, [["month_new", d.fresh], ["month_full", d.full]].filter((q) => q[1]).sort((a, b) => a[1] - b[1]).map(([k, t]) => { const i = dayNumber(t, p.tz) - today; return `<button type="button" data-i="${i}"${i === pos ? ' class="on"' : ""}>${esc(this._tr(k, { date: long(t) }))}</button>`; }).join(""));
      if (main) put(mid, `<b>${esc([...names(pos), phase(at)].join(", "))}</b><span>${esc(`${long(at.t)}, ${this._time(at.t, p.tz)}, ${this._inDays(at.day)}`)}</span>`);
      else put(mid, `<b>${esc(pos ? long(at.t) : this._raw("month_tonight"))}</b><span>${esc(read(pos))}</span>`);
      prev.disabled = pos === 0; next.disabled = pos === list.length - 1;
      prev.setAttribute("aria-label", this._raw("month_back")); next.setAttribute("aria-label", this._raw("month_forward"));

      const label = ["month_new", "month_full"].map((k) => this._tr(k, { date: "" }).trim()).join(", ");
      strip.hidden = style !== "strip"; reel.hidden = style === "strip";
      if (style === "strip") {
        strip.setAttribute("aria-valuemin", 1); strip.setAttribute("aria-valuemax", 30); strip.setAttribute("aria-valuenow", pos + 1); strip.setAttribute("aria-valuetext", `${long(at.t)}, ${read(pos)}`);
        strip.setAttribute("aria-label", label);
        return;
      }

      /* The row of big moons is drawn once a day, after that only the marked one changes */
      const room = this._width - 12, size = main ? 52 : 34, many = main ? clamp(Math.floor(room / 78), 3, 6) : clamp(Math.floor(room / 46), 5, 11);
      reel.className = main ? "reel big" : "reel"; reel.style.setProperty("--cell", `${room / many}px`); reel.style.setProperty("--size", `${size}px`); reel.setAttribute("aria-label", label);
      const html = list.map((q, i) => {
        const num = parts(q.t, p.tz).day, first = i === 0 || num === 1, short = this._day(q.t, p.tz);
        return `<button type="button" data-i="${i}" aria-label="${esc(`${long(q.t)}, ${read(i)}`)}"><span>${esc(main ? phase(q) : this._day(q.t, p.tz, { weekday: "short" }))}</span><canvas width="${size * 2}" height="${size * 2}"></canvas><b>${esc(main || first ? short : num)}</b><i>${events(i).slice(0, 3).map((k) => `<u style="background:${DOT(k.e.id)}"></u>`).join("")}</i></button>`;
      }).join("");
      if (reel._html !== html) {
        put(reel, html); this._reeled = null;
        const south = p.lat < 0;
        reel.querySelectorAll("canvas").forEach((c, i) => { const g = c.getContext("2d"), q = list[i]; g.scale(2, 2); paintMoon(g, size / 2, size / 2, size / 2, { lit: q.lit, tilt: q.age > 180 !== south ? 180 : 0, dark: "#30365f" }); });
      }
      if (this._reeled === pos) return;
      const jump = this._reeled === null; this._reeled = pos;
      reel.querySelectorAll("button").forEach((b, i) => {
        b.setAttribute("aria-current", i === pos); b.tabIndex = i === pos ? 0 : -1;
        if (i === pos) reel.scrollTo({ left: b.offsetLeft - (reel.clientWidth - b.offsetWidth) / 2, behavior: jump || (this._still && this._still.matches) ? "auto" : "smooth" });
      });
    }

    /* ---- Drawing ---- */
    _height(title = this._view.p.title) { return Math.round(clamp(this._width * 0.665, 212, 252)) - (title ? 0 : 20); }
    _fit(c, w, h) {
      const d = Math.min(2, window.devicePixelRatio || 1), a = Math.round(w * d), b = Math.round(h * d);
      if (c.width !== a || c.height !== b) { c.width = a; c.height = b; c.style.height = `${h}px`; }
      const g = c.getContext("2d");
      g.setTransform(d, 0, 0, d, 0, 0);
      return g;
    }

    /* The parts of the horizon that only change once a minute, on two layers: sky below, path and moon above */
    _bake(v) {
      const w = this._width, h = this._height();
      FONT = getComputedStyle(this).fontFamily || "sans-serif"; SMALL = 11;
      if (v.horizon) {
        this._under = this._under || document.createElement("canvas"); this._over = this._over || document.createElement("canvas");
        const g = this._fit(this._under, w, h), o = this._fit(this._over, w, h), { pts, dark, times, peak } = v.sky, n = v.n, base = h - 60, { m, now, p } = v;
        const X = (t) => ((t - n.start) / DAY) * w, slope = Math.min(base - (p.title ? 88 : 68), 66 + Math.max(0, peak) * 0.5) / Math.max(peak, 20), drop = 22, Y = (e) => (e >= 0 ? base - e * slope : base + drop * (1 - Math.exp((e * slope) / drop)));
        const at = (x) => { const f = clamp((x / w) * 144, 0, 143.999), i = Math.floor(f); return { sun: lerp(pts[i].sun, pts[i + 1].sun, f - i), moon: lerp(pts[i].moon, pts[i + 1].moon, f - i) }; };
        v.geo = { at, base };
        /* The sky from noon to noon: each column has the color of its own hour */
        g.clearRect(0, 0, w, h);
        const hour = w / 24, soft = (x, k) => {
          /* Averaged over a couple of hours, so that dusk and dawn melt into the night */
          const sum = [0, 0, 0]; let all = 0;
          for (let i = -4; i <= 4; i++) { const u = Math.exp(-i * i / 7); hex(skyColors(at(clamp(x + i * hour * 0.36, 0, w)).sun)[k]).forEach((c, j) => (sum[j] += c * u)); all += u; }
          return `#${sum.map((c) => Math.round(c / all).toString(16).padStart(2, "0")).join("")}`;
        };
        for (let x = 0; x < w; x += 2) {
          const top = soft(x + 1, "top"), low = soft(x + 1, "low"), q = g.createLinearGradient(0, 0, 0, base);
          q.addColorStop(0, top); q.addColorStop(0.45, mix(top, low, 0.1)); q.addColorStop(0.8, mix(top, low, 0.55)); q.addColorStop(1, low); g.fillStyle = q;
          /* Wider than the step, so that no seam shows on screens with 125% or 150% scaling */
          g.fillRect(x, 0, 3.5, base);
        }
        g.save(); g.beginPath(); g.rect(0, 0, w, base); g.clip();
        for (const t of [n.set, n.rise]) if (t !== null) { g.save(); g.translate(X(t), base); g.scale(1.5, 1); glow(g, 0, 0, hour * 3.4 + 20, "#ffb067", 0.6); g.restore(); }
        g.restore();
        /* The light of this moment over the whole night: pale by day, warm at dusk, dark at night */
        const mood = skyColors(m.sun), tone = g.createLinearGradient(0, 0, 0, base);
        tone.addColorStop(0, rgba(mood.top, 0.5)); tone.addColorStop(0.5, rgba(mix(mood.top, mood.low, 0.2), 0.46)); tone.addColorStop(1, rgba(mood.low, 0.4)); g.fillStyle = tone; g.fillRect(0, 0, w, base);
        g.fillStyle = GROUND; g.fillRect(0, base, w, h - base);

        o.clearRect(0, 0, w, h);
        const x = X(now), y = Y(m.el), path = pts.map((q) => [X(q.t), Y(q.moon)]), isUp = m.el > HORIZON, night = clamp((-m.sun - 2) / 10);
        const area = (a, b, alpha) => {
          o.save(); o.beginPath(); o.rect(a, 0, b - a, base); o.clip(); trace(o, path); o.lineTo(w, h); o.lineTo(0, h);
          const q = o.createLinearGradient(0, Y(peak), 0, base); q.addColorStop(0, rgba("#f6ecca", alpha)); q.addColorStop(1, rgba("#f6ecca", alpha * 0.45)); o.fillStyle = q; o.fill(); o.restore();
        };
        area(x, w, 0.1 + 0.1 * m.lit); area(0, x, 0.28 + 0.42 * m.lit);
        o.save(); o.beginPath(); o.rect(0, base, x, h - base); o.clip(); trace(o, path); o.lineTo(w, base); o.lineTo(0, base); o.fillStyle = "rgba(120,130,200,.28)"; o.fill(); o.restore();
        line(o, path, "rgba(255,255,255,.62)", 1.5);
        o.save(); o.beginPath(); o.rect(0, 0, x, h); o.clip(); line(o, path, "#f6ecca", 2); o.restore();
        o.fillStyle = "rgba(255,255,255,.5)"; o.fillRect(0, base - 0.5, w, 1);
        for (const [a, b] of dark) { o.fillStyle = "#8f9bff"; box(o, X(a), base - 1.5, Math.max(3, X(b) - X(a)), 3, 1.5); }
        /* Moonrise and moonset where the path crosses the horizon, sunset and sunrise below */
        const time = (t) => this._time(t, p.tz), r = times.find((q) => q.up), s = times.find((q) => !q.up);
        const ra = r && `↑ ${time(r.t)}`, sa = s && `↓ ${time(s.t)}`, rw = r ? wide(o, ra, 12, 500) : 0, sw = s ? wide(o, sa, 12, 500) : 0;
        let rx = r ? clamp(X(r.t), 8, w - rw - 8) : 0, sx = s ? clamp(X(s.t) - sw, 8, w - sw - 8) : 0;
        if (r && s && rx < sx + sw + 8 && sx < rx + rw + 8) { const c = (rx + rw + sx) / 2, right = X(s.t) > X(r.t); rx = right ? c - rw - 5 : c + 5; sx = right ? c + 5 : c - sw - 5; }
        /* Step aside for the moon when it sits on a label */
        const mx = clamp(x, 18, w - 18), near = y > base - 14;
        if (r && near && rx < mx + 14 && rx + rw > mx - 14) rx = mx + 16 + rw < w ? mx + 16 : mx - 16 - rw;
        if (s && near && sx < mx + 14 && sx + sw > mx - 14) sx = mx - 16 - sw > 0 ? mx - 16 - sw : mx + 16;
        if (r) txt(o, ra, rx, base + 17, 12, { w: 500 });
        if (s) txt(o, sa, sx, base + 17, 12, { w: 500 });
        for (const t of [n.set, n.rise]) {
          if (t === null) continue;
          const q = time(t), tw = wide(o, q, 12), k = clamp(X(t) - (tw + 15) / 2, 14, w - tw - 29), ly = h - 11;
          o.fillStyle = "#ffd45e"; o.beginPath(); o.arc(k + 5, ly - 1, 4.5, PI, TAU); o.fill(); o.fillRect(k - 1, ly, 12, 1.4);
          txt(o, q, k + 15, ly + 1, 12, { c: "rgba(255,255,255,.82)" });
        }
        if (isUp) {
          line(o, [[mx, base], [mx, Math.min(base, y + 16)]], "rgba(255,255,255,.7)", 1.2, [2, 3]);
          o.save(); o.beginPath(); o.rect(0, 0, w, base); o.clip(); glow(o, mx, y, 34 + 34 * m.lit, "#f6eccb", (0.25 + 0.4 * m.lit) * (0.35 + 0.65 * night)); o.restore();
        }
        o.globalAlpha = isUp ? 1 : 0.55;
        paintMoon(o, mx, y, isUp ? 16 : 11, { lit: m.lit, tilt: m.tilt, face: m.face, dark: night > 0.3 ? "#2b3150" : isUp ? "rgba(70,100,150,.45)" : "#2b3150" }); o.globalAlpha = 1;
        v.geo.moon = [mx, y];
      }
      if (v.month && this._config.month_style === "strip") this._drawMonth(v);
    }

    _drawMonth(v) {
      const c = this._$.strip, w = this._width, h = 100, g = this._fit(c, w, h), d = v.month, gap = this._gap(), cy = 41, amp = 19, r = Math.min(gap * 0.46, 7.5), pick = this._night, south = v.p.lat < 0;
      g.clearRect(0, 0, w, h);
      const Y = (age) => cy + amp * cos(age), wave = [];
      for (let i = 0; i <= 29; i += 0.25) { const a = d.nights[Math.floor(i)], b = d.nights[Math.min(29, Math.floor(i) + 1)]; wave.push([16 + i * gap, Y(a.age + mod(b.age - a.age) * (i % 1))]); }
      line(g, wave, "rgba(255,255,255,.2)", 1.2);
      const spot = (q, i) => {
        const x = 16 + i * gap, y = Y(q.age), on = i === pick, s = on ? Math.max(9.5, r * 1.35) : r;
        if (on) { disc(g, x, y, s + 3.5, GROUND); glow(g, x, y, s * 2.6, "#f6eccb", 0.3); ring(g, x, y, s + 3, "#ffd86b", 1.6); }
        paintMoon(g, x, y, s, { lit: q.lit, tilt: q.age > 180 !== south ? 180 : 0, dark: "#30365f" });
      };
      d.nights.forEach((q, i) => i !== pick && spot(q, i)); spot(d.nights[pick], pick);
      const seen = {};
      for (const { e, i } of v.marks) { const k = seen[i] = (seen[i] || 0) + 1; disc(g, 16 + i * gap, 73 + (k - 1) * 5.5, 2.2, DOT(e.id)); }
      /* Dates on Mondays */
      let last = null;
      d.nights.forEach((q, i) => {
        const dow = new Date(q.t + tzOffset(q.t, v.p.tz)).getUTCDay(), mon = parts(q.t, v.p.tz).month;
        if (dow !== 1 || i > 28) return;
        const label = mon !== last ? this._day(q.t, v.p.tz) : this._day(q.t, v.p.tz, { day: "numeric" });
        last = mon;
        const tw = wide(g, label, 11.5), x = clamp(16 + i * gap, tw / 2 + 12, w - tw / 2 - 12);
        txt(g, label, x, 93, 11.5, { al: "center", c: "rgba(255,255,255,.74)" });
      });
    }

    _paint(v) {
      if (v.horizon) this._paintHorizon(v);
      if (v.open) this._paintEvent(v);
    }

    _paintHorizon(v) {
      const w = this._width, h = this._height(), g = this._fit(this._$.hz.querySelector("canvas"), w, h), t = this._sky || 3, { at, base, moon: spot } = v.geo, n = Math.round((w * base) / 780);
      g.drawImage(this._under, 0, 0, w, h);
      /* Stars where it is dark, fading where the moon is up and bright */
      for (let i = 0; i < n; i++) {
        const x = rnd(i) * w, q = at(x), a = clamp((-q.sun - 6) / 10) * (0.35 + 0.65 * clamp((-v.m.sun - 3) / 9)) * (1 - 0.84 * v.m.lit * clamp(sin(q.moon) * 1.8 + 0.2)) * (0.3 + 0.7 * rnd(i + 9)) * (0.75 + 0.25 * Math.sin(t * (0.6 + rnd(i + 5) * 1.6) + i));
        if (a < 0.02) continue;
        g.globalAlpha = a; disc(g, x, rnd(i + 3) ** 1.15 * (base - 6), rnd(i + 7) > 0.9 ? 1.4 : 0.8, "#fff");
      }
      g.globalAlpha = 1;
      if (this._config.clouds && this._config.weather_entity) {
        g.save(); g.beginPath(); g.rect(0, 0, w, base); g.clip();
        const k = Math.round(w / 26);
        for (let i = 0; i <= k; i++) {
          const x = (i / k) * w, c = this._cloudAt(v.n.start + (i / k) * DAY);
          if (c !== null && c > 20) cloud(g, x + Math.sin(t * 0.12 + i * 2) * 7, 26 + rnd(i + 20) * (base - 62), 84 + rnd(i + 30) * 66, ((c - 20) / 80) * 0.72);
        }
        g.restore();
      }
      g.drawImage(this._over, 0, 0, w, h);
      return spot;
    }

    _paintEvent(v) {
      const w = this._width, h = Math.max(212, this._height()), node = this._$.ev, g = this._fit(node.querySelector("canvas"), w, h), e = v.e, p = v.p, k = Math.min(h / H, w / W), now = this._now;
      /* From card pixels to the 340 x 226 drawing space, centered and aligned to the bottom */
      const x0 = (w - W * k) / 2, y0 = h - H * k;
      L = -x0 / k; R = W + x0 / k; T = -y0 / k; SMALL = 11 / k; FONT = getComputedStyle(this).fontFamily || "sans-serif";
      g.save(); g.translate(x0, y0); g.scale(k, k);
      const live = v.phase === "now" && now >= e.start && now <= e.end;
      const s = {
        e, now, live, lat: p.lat, cloud: v.cloud, month: e.month, points: this._points(),
        v: (key, swap) => this._tr(key, swap, v.vars), time: (t) => this._time(t, p.tz), day: (t, o) => this._day(t, p.tz, o), km: (x) => this._km(x), num: (x, d) => this._number(x, d), dir: (a) => this._dir(a),
        minutes: (t) => { const q = parts(t, p.tz); return q.hour * 60 + q.minute; },
        hour: (t) => { const q = parts(t, p.tz).hour; return this._ampm() ? `${q % 12 || 12}${q < 12 ? "a" : "p"}` : String(q).padStart(2, "0"); },
        moon: (t) => moon(t, p.lat, p.lon), shadow: (t) => shadow(t, p.lat, p.lon), bite: (t) => bite(t, p.lat, p.lon),
      };
      const said = [].concat(SCENES[e.id][v.side](g, this._clock, s));
      if (e.id !== "iss") veil(g, this._clock, v.cloud);
      g.restore();
      put(node.querySelector(".big"), esc(said[1] || v.title)); put(node.querySelector(".hd .sub"), esc(said[0]));
      const label = `${said[1] || v.title}, ${said[0]}`;
      if (node.getAttribute("aria-label") !== label && !(this._spoken > Date.now() - 5000)) { node.setAttribute("aria-label", label); this._spoken = Date.now(); }
    }

    /* Moves only while the card is on screen. Calm: full speed for 20 seconds, then slow and with fewer frames. */
    _run() {
      const still = this._config && (this._config.motion === "still" || (this._still && this._still.matches));
      if (still) { if (this._view && this._view.open) { const t = this._view.e.id === "iss" && this._view.side === "effect" ? 13 : 5; if (this._clock !== t) { this._clock = t; this._paint(this._view); } } return; }
      if (this._raf || !this._seen || !this.isConnected || !this._view) return;
      let last = 0;
      const step = (ts) => {
        if (!this._seen || !this.isConnected || (this._still && this._still.matches) || this._config.motion === "still") { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        const v = this._view;
        if (!v.open && !v.horizon) return;
        const slow = this._config.motion === "calm" && this._opened > 20, wait = v.open ? (slow ? 78 : 31) : slow ? 240 : 110;
        if (!last) last = ts - wait;
        if (ts - last < wait) return;
        const dt = Math.min(0.3, (ts - last) / 1000);
        last = ts;
        this._opened = (this._opened || 0) + dt; this._clock += dt * (slow ? 0.4 : 1); this._sky = (this._sky || 3) + dt * (slow ? 0.5 : 1);
        this._paint(v);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  const EVENT_DEFAULTS = Object.fromEntries(EVENTS.map((id) => [id, "both"]));
  function editorSchema(E, X) {
    const toggle = (name) => ({ name, selector: { boolean: {} } }), days = (name, max) => ({ name, selector: { number: { min: 0, max, step: 1, mode: "box" } } });
    const entity = (name, domain) => ({ name, selector: { entity: { filter: [{ domain }] } } });
    const choice = (name, list, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: list.map((value) => ({ value, label: name === "language" && value !== "auto" ? languageName(value) : E[value] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      toggle("show_header"),
      { type: "grid", name: "", schema: [choice("language", OPTIONS.language), choice("motion", OPTIONS.motion)] },
      { type: "expandable", title: E._moon, icon: "mdi:moon-waning-crescent", schema: [
        toggle("horizon"), toggle("month"), choice("month_style", OPTIONS.month_style),
        { name: "fields", selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: X[`field_${value}`] })) } } },
        toggle("field_icons"),
      ] },
      { type: "expandable", title: E._ev, icon: "mdi:creation", schema: [
        toggle("event_bar"), toggle("wiki"),
        { type: "grid", name: "", schema: [days("event_days", 60), days("diagram_days", 60), choice("event_view", OPTIONS.event_view), choice("event_color", ["event"], true)] },
        choice("preview_event", ["none", ...EVENTS]),
      ] },
      { type: "expandable", name: "events", title: E._pick, icon: "mdi:star-shooting", schema: [{ type: "grid", name: "", schema: EVENTS.map((id) => choice(id, MODES)) }] },
      { type: "expandable", name: "icons", title: E._icons, icon: "mdi:shape-outline", schema: [{ type: "grid", name: "", schema: [...EVENTS, ...FIELDS, "wiki"].map((name) => ({ name, label: name === "wiki" ? "Wikipedia" : name in EVENT_DEFAULTS ? E[name] : X[`field_${name}`], selector: { icon: { placeholder: ICONS[name] } } })) }] },
      { type: "expandable", title: E._live, icon: "mdi:satellite-variant", schema: [entity("iss_entity", "sensor"), entity("aurora_entity", "sensor"), days("aurora_from", 100)] },
      forecastForm(E, toggle("clouds")),
      texts("moon", "mdi:moon-full"), texts("events", "mdi:calendar-star"), texts("scenes", "mdi:movie-open-star-outline"), texts("words", "mdi:format-letter-case"),
      { type: "expandable", title: E._loc, icon: "mdi:map-marker-outline", schema: [
        { type: "grid", name: "", schema: [
          { name: "latitude", selector: { number: { min: -90, max: 90, step: "any", mode: "box" } } },
          { name: "longitude", selector: { number: { min: -180, max: 180, step: "any", mode: "box" } } },
        ] },
        { name: "time_zone", selector: { text: {} } },
      ] },
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v !== "" && v !== null && v !== undefined));
    const config = keep({ ...value, texts: keep(value.texts), icons: keep(value.icons), events: Object.fromEntries(Object.entries(keep(value.events)).filter(([, v]) => v !== "both")) });
    for (const k of ["texts", "icons", "events"]) if (!Object.keys(config[k]).length) delete config[k];
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    const { type, ...rest } = config;
    return type ? { type, ...rest } : rest;
  }

  class MaiHaLunarCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          this._config = tidy(e.detail.value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      if (lang !== this._lang) {
        const E = EDITOR[lang], X = TEXTS[lang];
        this._lang = lang;
        this._form.schema = editorSchema(E, X);
        this._form.computeLabel = (s) => s.label || E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, texts: data.texts || {}, icons: data.icons || {}, events: { ...EVENT_DEFAULTS, ...data.events } };
    }
  }

  /* Home Assistant 2026.6 and newer offer cards for the entity you pick: this one for the moon phase, northern lights and station sensors */
  function suggestion(hass, id) {
    const s = hass.states[id], from = ((hass.entities || {})[id] || {}).platform;
    if (!s || !id.startsWith("sensor.")) return null;
    const own = Array.isArray(s.attributes.passes) ? { iss_entity: id } : from === "aurora" ? { aurora_entity: id } : from === "moon" ? {} : null;
    return own && { config: { type: `custom:${TAG}`, ...MaiHaLunarCard.getStubConfig(hass), ...own } };
  }

  MaiHaLunarCard.lib = LIB.lunar = {
    suggestion, CARD, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, MODES, FIELDS, DEFAULTS, EVENTS, COLORS, ICONS, WIKI, wikiPage, SCENES, moonGeo, sunGeo, planetGeo, centuries, moon, moonEl, sunEl, moonPhase, phases, night, darkSky, moonTimes,
    lunarEclipse, solarEclipse, bite, cover, findEvents, phaseOf, pickEvent, nextPass, kpNeeded, clearSky, wallTime, dayNumber, parts, inkOn, editorSchema, tidy,
  };

  if (!customElements.get(TAG)) {
    /* The line about tonight, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, turning(MaiHaLunarCard, "moon", { floor: () => GROUND }));
    customElements.define(`${TAG}-editor`, signed(MaiHaLunarCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/lunar/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}

/*
 * Elements - Rain
 * Rain now, the last hours and every total of your weather station, for Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-rain-card";
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("rain");

  const TEXT_GROUPS = {
    rain: ["rain_drizzle", "rain_light", "rain_moderate", "rain_heavy", "rain_very_heavy", "rain_burst", "rain_stopped", "dry_for", "dry_unknown",
      "detail_since", "detail_today", "detail_hour", "detail_stopped", "detail_last", "detail_last_today", "detail_last_day", "detail_none", "now_peak", "now_today"],
    values: ["field_rate", "field_hour", "field_today", "field_h24", "field_event", "field_last_event", "field_week", "field_month", "field_year", "field_total", "field_peak", "short_days", "short_hours",
      "days_title", "days_wet", "axis_now", "axis_today"],
    alert: ["alert_title", "alert_heavy", "alert_heavy_msg", "alert_very_heavy", "alert_very_heavy_msg", "alert_burst", "alert_burst_msg"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    units: ["auto", "mm", "in"],
    layout: ["layers", "both", "horizon"],
    rain_style: ["drops", "drip", "dots", "lines"],
    motion: ["full", "calm", "still"],
  };
  const FIELDS = ["rate", "hour", "today", "h24", "event", "week", "month", "year", "total", "peak"];
  const ROWS = ["hour", "today", "h24", "event", "week", "month", "year", "total"];
  const WINDOWS = ["auto", 3, 12, 24, 72, 192];
  /* Which sensor holds which value */
  const ENTITY = { rate: "rate_entity", hour: "hourly_entity", today: "daily_entity", h24: "h24_entity", event: "event_entity", week: "weekly_entity", month: "monthly_entity", year: "yearly_entity", total: "total_entity" };
  const ENTITIES = [...Object.values(ENTITY), "state_entity"];

  const DEFAULTS = {
    language: "auto", units: "auto", layout: "layers", rain_style: "drops", reflection: false, motion: "full", window: "auto", show_header: true,
    fields: ["hour", "today", "h24"], days: true, totals: true,
    alert: true, alert_from: 30, alert_color: "level", forecast: true, forecast_days: 7,
  };

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c).join(",")},${a})`;

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(color) {
    const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so the text on it can be chosen. Unknown colors become red. */
  function toHexColor(color, fallback = "#cf3a3a") {
    if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    if (typeof document === "undefined") return fallback;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color;
    return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
  }

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  /* Clock time to milliseconds. Days are allowed to run over: day 0 is the last day of the month before. */
  function wallTime(y, m, d, h, tz) {
    const guess = Date.UTC(y, m - 1, d, h), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; };
    const once = guess - off(guess);
    return guess - off(once);
  }
  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };
  const dayStart = (ms, tz, add = 0) => { const p = parts(ms, tz); return wallTime(p.year, p.month, p.day + add, 0, tz); };
  const dayNumber = (ms, tz) => { const p = parts(ms, tz); return Math.round(Date.UTC(p.year, p.month - 1, p.day) / DAY); };

  /* ------------------------------------------------------------------ */
  /* Rain                                                                */
  /* ------------------------------------------------------------------ */
  /* Millimeters, or millimeters per hour, from any unit Home Assistant uses for rain */
  function toMm(v, unit = "") {
    const u = unit.toLowerCase(), k = u.startsWith("in") ? 25.4 : u.startsWith("cm") ? 10 : 1;
    return (v * k) / (/\/d/.test(u) ? 24 : 1);
  }

  /* Intensity steps in mm/h: debole, moderata, forte, molto forte, nubifragio (University of Naples), plus drizzle */
  const LEVELS = [{ key: "drizzle", from: 0 }, { key: "light", from: 0.5 }, { key: "moderate", from: 2 }, { key: "heavy", from: 10 }, { key: "very_heavy", from: 30 }, { key: "burst", from: 60 }];
  const levelOf = (rate) => LEVELS.filter((l) => rate >= l.from).pop().key;
  /* 0 to 1, from the first drops to a cloudburst. It drives colors, waves and the number of drops. */
  const force = (rate) => clamp(Math.log10(1 + rate) / Math.log10(61));

  const ALERTS = { heavy: ["#f4c430", "#3d2c00"], very_heavy: ["#f08a3c", "#3f1a00"], burst: ["#cf3a3a", "#ffffff"] };
  function rainAlert(c, rate) {
    if (!c.alert || rate === null || rate <= 0 || rate < (+c.alert_from || 0)) return null;
    const l = levelOf(rate), key = l === "burst" || l === "very_heavy" ? l : "heavy";
    if (!c.alert_color || c.alert_color === "level") return { key, bg: ALERTS[key][0], ink: ALERTS[key][1] };
    const bg = c.alert_color === "red" ? "#cf3a3a" : toHexColor(c.alert_color);
    return { key, bg, ink: inkOn(bg) };
  }

  /* History is a list of steps { t, v }: the value v holds from t until the next step.
     Average of the steps in n equal slots between a and b. */
  function bins(steps, a, b, n) {
    const out = new Array(n).fill(0), size = (b - a) / n;
    steps.forEach((s, i) => {
      if (!(s.v > 0)) return;
      const to = Math.min(b, i + 1 < steps.length ? steps[i + 1].t : b);
      let t = Math.max(a, s.t);
      for (let k = clamp(Math.floor((t - a) / size), 0, n - 1); t < to && k < n; k++) {
        const edge = k === n - 1 ? to : Math.min(to, a + (k + 1) * size);
        if (edge > t) { out[k] += s.v * (edge - t); t = edge; }
      }
    });
    return out.map((v) => v / size);
  }
  const amount = (steps, a, b) => (bins(steps, a, b, 1)[0] * (b - a)) / HOUR;

  /* The rain that is falling, or the last one: start, end and peak. Short breaks belong to it. */
  function spell(steps, now, gap = 45 * MIN) {
    let start = null, end = null, peak = null;
    for (let i = steps.length - 1; i >= 0; i--) {
      if (!(steps[i].v > 0)) continue;
      const to = Math.min(now, i + 1 < steps.length ? steps[i + 1].t : now);
      if (end === null) end = to;
      else if (start - to > gap) break;
      start = steps[i].t;
      if (!peak || steps[i].v > peak.v) peak = { v: steps[i].v, t: steps[i].t };
    }
    return start === null ? null : { start, end, peak };
  }
  /* Totals per hour or per day become steps too, so every chart reads the same kind of list */
  const asSteps = (list, size) => list.flatMap((q, i) => (i + 1 < list.length && list[i + 1].t <= q.t + size ? [{ t: q.t, v: (q.v * HOUR) / size }] : [{ t: q.t, v: (q.v * HOUR) / size }, { t: q.t + size, v: 0 }]));

  /* What is going on, from everything that is known. `wet` goes from 1 to 0 in the two hours after the rain. */
  function read({ now, rate, on, steps, hours, days }) {
    const raining = rate > 0 || !!on, r = Math.max(rate || 0, raining ? 0.1 : 0);
    let last = spell(steps, now), exact = true;
    if (!last && !raining) {
      const s = spell(asSteps(hours, HOUR), now, 3 * HOUR);
      if (s) last = s;
      else { const d = [...days].reverse().find((q) => q.v > 0); if (d) { last = { start: d.t, end: d.t + DAY, peak: null }; exact = false; } }
    }
    const since = raining ? 0 : last ? Math.max(0, now - last.end) : Infinity;
    return { raining, rate: r, level: raining ? levelOf(r) : null, force: raining ? force(r) : 0, last, exact, since, wet: raining ? 1 : clamp(1 - since / (2 * HOUR)) };
  }

  /* Hours to show: short in a sudden downpour, longer when it has been dry for a while */
  function pickWindow(m, choice) {
    if (+choice) return +choice;
    if (m.raining && m.rate >= 10 && m.last && m.last.end - m.last.start < 2 * HOUR) return 3;
    if (m.raining || m.since < 20 * HOUR) return 24;
    return m.since < 7.2 * DAY ? 192 : 720;
  }

  /* Rain sensors by name. One device and one gauge at a time: the most complete set, then the one that measured more.
     `near` asks for the set that a given sensor belongs to. */
  function findSensors(hass, near) {
    const all = Object.values((hass && hass.states) || {}), text = (s) => `${s.entity_id} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
    const rainy = all.filter((s) => s.entity_id.startsWith("sensor.") && (/precipitation/.test((s.attributes || {}).device_class || "") || /\brain|\bpioggia|\bpiogge/.test(text(s))));
    const tests = {
      rate_entity: (s, t) => (s.attributes || {}).device_class === "precipitation_intensity" || /rate|intensit/.test(t),
      hourly_entity: (s, t) => /hourly|last hour|orari|ultima ora/.test(t), h24_entity: (s, t) => /24 ?h|h24|24 ?ore/.test(t), daily_entity: (s, t) => /daily|today|giornalier|oggi/.test(t),
      event_entity: (s, t) => /event/.test(t), weekly_entity: (s, t) => /week|settiman/.test(t), monthly_entity: (s, t) => /month|mensil|mese/.test(t), yearly_entity: (s, t) => /year|annual|anno/.test(t), total_entity: (s, t) => /total/.test(t),
    };
    const pick = (list) => {
      const out = {};
      for (const [key, test] of Object.entries(tests)) { const s = list.find((q) => !Object.values(out).includes(q.entity_id) && (key === "rate_entity" || (q.attributes || {}).device_class !== "precipitation_intensity") && test(q, text(q))); if (s) out[key] = s.entity_id; }
      return out;
    };
    const device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || "", groups = {};
    for (const s of rainy) { const k = `${device(s)}|${/piezo/.test(text(s))}`; (groups[k] = groups[k] || []).push(s); }
    const fell = (o) => ["yearly_entity", "monthly_entity", "weekly_entity", "daily_entity"].reduce((a, k) => a + (o[k] ? parseFloat(hass.states[o[k]].state) || 0 : 0), 0), full = (o) => Math.min(4, Object.keys(o).length);
    const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near));
    const best = (own.length ? own : Object.values(groups)).map(pick).sort((a, b) => full(b) - full(a) || fell(b) - fell(a) || Object.keys(b).length - Object.keys(a).length)[0] || {};
    const state = all.find((s) => s.entity_id.startsWith("binary_sensor.") && !/battery|connectivity|problem|update/.test((s.attributes || {}).device_class || "") && /\brain|\bpioggia/.test(text(s)));
    return state ? { ...best, state_entity: state.entity_id } : best;
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Flat shapes only: the wet feeling comes from how they move */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2, ICE = "#e4f8fc", AQUA = "#6fdcf0", LAYER = ["#9fe2ee", "#6cc3d6", "#1f7793", "#145c78", "#0b3a52", "#082c40", "#06202f", "#041721"];
  const LOOK = { dry: ["#1c5794", "#5e9dd2", "#143a5e"], rain: ["#2b4757", "#7290a0", "#1b333f"], burst: ["#23233f", "#5a5a80", "#191a30"], night: ["#0b1a2c", "#24405a", "#0a1624"] };

  /* Sky at the top, sky at the horizon and ground */
  function colors(m, dark) {
    const k = m.raining ? ease((m.force - 0.42) / 0.55) : 0;
    return LOOK.dry.map((c, i) => mix(mix(mix(LOOK.rain[i], LOOK.burst[i], k), c, m.raining ? 0 : 1 - m.wet), LOOK.night[i], dark ? 0.55 : 0));
  }

  /* Round below, pointed above. x, y is the center of the round part. */
  function drop(g, x, y, r, long = 2.7) {
    g.moveTo(x, y - r * long);
    g.bezierCurveTo(x + r * 0.3, y - r * 1.5, x + r, y - r * 0.75, x + r, y);
    g.arc(x, y, r, 0, Math.PI);
    g.bezierCurveTo(x - r, y - r * 0.75, x - r * 0.3, y - r * 1.5, x, y - r * long);
  }
  const dot = (g, x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };

  /* The rhythm of a drip: it grows, lets go at 0.8 and pulls back. */
  const beat = (i, t, f, slow = 1) => (t / (lerp(1.9, 0.75, f) * slow * (0.8 + 0.4 * hash(i))) + hash(i + 9)) % 1;
  const swell = (k) => (k < 0.8 ? ease(k / 0.8) : 1 - ease((k - 0.8) / 0.14));

  /* A water surface seen from the side: every drop that lands sends a small wave to both sides */
  class Water {
    constructor() { this.n = 0; }
    fit(w) { const n = Math.max(24, Math.round(w / 4) + 1); this.w = w; if (n !== this.n) { this.n = n; this.h = new Float32Array(n); this.v = new Float32Array(n); } }
    hit(x, power) {
      const c = (x / this.w) * (this.n - 1);
      for (let i = Math.max(0, Math.ceil(c - 5)); i <= Math.min(this.n - 1, c + 5); i++) this.v[i] += power * Math.exp(-((i - c) ** 2) / 2.6);
    }
    step(dt) {
      const { h, v, n } = this;
      for (let left = Math.min(dt, 0.1); left > 1e-4; left -= 1 / 90) {
        const d = Math.min(left, 1 / 90);
        for (let i = 0; i < n; i++) v[i] += (780 * ((i ? h[i - 1] : h[i]) + (i < n - 1 ? h[i + 1] : h[i]) - 2 * h[i]) - 9 * h[i] - 2.3 * v[i]) * d;
        for (let i = 0; i < n; i++) h[i] = clamp(h[i] + v[i] * d, -11, 11);
      }
    }
    at(x) { const c = clamp(x / this.w, 0, 0.9999) * (this.n - 1), i = Math.floor(c); return lerp(this.h[i], this.h[i + 1], c - i); }
  }

  /* The intensity chart hangs from a line. Four ways to draw the same values: `len` in pixels per column. */
  const CHART = {
    lines(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const x = (i + 0.5) * s.p; g.moveTo(x, s.top); g.lineTo(x, s.top + l); } });
      g.strokeStyle = rgba(ICE, 0.95); g.lineWidth = Math.min(2.2, s.p * 0.46); g.lineCap = "round"; g.stroke();
    },
    /* A string with a drop at its end. More rain, longer string and bigger drop. */
    drops(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const x = (i + 0.5) * s.p; g.moveTo(x, s.top); g.lineTo(x, s.top + l - 3); } });
      g.strokeStyle = rgba(ICE, 0.42); g.lineWidth = 1; g.stroke();
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const r = s.size(l), k = s.bulge(i); drop(g, (i + 0.5) * s.p, s.top + l + k * 2.5, r * (1 + 0.22 * k), 2.5); } });
      g.fillStyle = rgba(ICE, 0.97); g.fill();
    },
    /* Falling dots, small above and bigger below. The last columns move. */
    dots(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => {
        if (!l) return;
        const gap = 7.2, x = (i + 0.5) * s.p, live = s.live(i), off = live ? (s.t * 26 * (0.8 + 0.4 * hash(i)) + hash(i) * gap) % gap : hash(i) * 2.4;
        for (let y = off + 2; y <= l + 0.5; y += gap) dot(g, x, s.top + y, lerp(0.8, Math.min(2.9, s.p * 0.37), clamp(y / Math.max(l, 22))));
      });
      g.fillStyle = rgba(ICE, 0.95); g.fill();
    },
    /* One body of water with rounded drips. Neighbors flow into each other near the line. */
    drip(g, s) {
      const r = s.p * 0.31, c = s.p / 2 - r, y0 = s.top, n = s.len.length, L = (i) => (i < 0 || i > n ? 0 : i === n ? L(n - 1) : s.len[i] ? Math.max(s.len[i], 4) + s.bulge(i) * 3.5 : 0);
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const l = L(i);
        if (!l) continue;
        const x = (i + 0.5) * s.p, a = L(i - 1), b = L(i + 1), left = a ? Math.min(a, l) * 0.46 : 0, right = b ? Math.min(b, l) * 0.46 : 0, tip = r * (1 + 0.28 * s.bulge(i)), low = y0 + Math.max(l - tip, 1);
        /* Each drip closes on its own; the notches between two drips are round */
        const up = y0 + left, vp = y0 + right;
        g.moveTo(x - s.p / 2 - (a ? 0 : 3), y0 - 0.5);
        if (a) g.lineTo(x - s.p / 2, up); else g.quadraticCurveTo(x - r, y0, x - r, y0 + Math.min(5, l * 0.5));
        if (a) g.quadraticCurveTo(x - r, up, x - r, Math.min(low, up + c * 2.2));
        g.lineTo(x - tip, low); g.arc(x, low, tip, Math.PI, 0, true); g.lineTo(x + r, Math.min(low, vp + c * 2.2));
        if (b) { g.quadraticCurveTo(x + r, vp, x + s.p / 2, vp); g.lineTo(x + s.p / 2, y0 - 0.5); } else { g.lineTo(x + r, y0 + Math.min(5, l * 0.5)); g.quadraticCurveTo(x + r, y0, x + s.p / 2 + 3, y0 - 0.5); }
        g.closePath();
      }
      g.fillStyle = s.color; g.fill();
    },
  };
  const PITCH = { lines: 3.7, drops: 9, dots: 7.4, drip: 9.6 };

  /* Everything that moves: falling drops, splashes, rings and beads. Positions are in card pixels. */
  class Rain {
    constructor() { this.water = new Water(); this.clear(); }
    clear() { this.fall = []; this.splash = []; this.rings = []; this.beads = []; this.t = 0; this.debt = 0; this.rand = random(11); this.film = []; }

    /* o: { w, start, floor(x, z), force, wet, raining, calm, style, layers, tilt, dim, tips, slow, edge } */
    step(dt, o) {
      const { rand, water } = this, f = o.force;
      this.t += dt;
      water.fit(o.w);
      /* New drops */
      const busy = o.few || 1, speedy = lerp(190, 440, f), many = o.raining ? ((3.2 + 5 * f + 17 * f * f) * (o.w / 354) * busy * (o.calm ? 0.55 : 1) * speedy) / o.drop : 0;
      this.debt += many * dt;
      while (this.debt > 1) {
        this.debt -= 1;
        const r = lerp(1.6, 3.5, clamp(f * 0.6 + rand() * 0.5)), speed = speedy * (0.82 + rand() * 0.36);
        this.fall.push({ x: rand() * (o.w + (o.tilt ? 60 : 0)), y: o.start - rand() * 24, v: speed, r, a: o.dim || 1, z: rand() });
      }
      /* The live end of the chart lets go of a drop now and then */
      for (const q of o.tips || []) {
        if (beat(q.i, this.t - dt, f, o.slow) < 0.8 && beat(q.i, this.t, f, o.slow) >= 0.8) this.fall.push({ x: q.x, y: q.y + 3, v: 40, r: lerp(1.9, 3, f), a: 1, g: 620, z: rand() });
      }
      /* After the rain, the last drops */
      if (!o.raining && o.wet > 0 && rand() < dt * 0.55 * o.wet) this.fall.push({ x: 16 + rand() * (o.w - 32), y: o.start, v: 20, r: 2.3, a: 0.9, g: 520, z: rand() });

      for (const d of this.fall) {
        if (d.g) d.v = Math.min(520, d.v + d.g * dt);
        d.y += d.v * dt;
        if (o.tilt) d.x -= d.v * dt * 0.176;
        const y = o.floor(d.x, d.z);
        if (d.y >= y) {
          d.dead = true;
          if (d.x < 0 || d.x > o.w) continue;
          water.hit(d.x, d.r * d.r * lerp(9, 17, f) * (d.g ? 1.5 : 1));
          this.rings.push({ x: d.x, y, r: 1, a: d.a });
          const n = o.soft ? (rand() < 0.3 ? 1 : 0) : d.r > 1.9 || d.g ? 2 + (rand() < f ? 1 : 0) : rand() < 0.4 ? 1 : 0;
          for (let i = 0; i < n; i++) this.splash.push({ x: d.x, y: y - 1, y0: y, vx: (rand() - 0.5) * lerp(70, 120, f), vy: -lerp(62, 135, f) * (0.6 + rand() * 0.6), r: 0.8 + rand() * 0.7 });
        }
      }
      this.fall = this.fall.filter((d) => !d.dead).slice(-160);
      for (const s of this.splash) { s.vy += 560 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.dead = s.vy > 0 && s.y > s.y0; }
      this.splash = this.splash.filter((s) => !s.dead).slice(-90);
      for (const q of this.rings) { q.r += dt * 26; q.a -= dt * 1.15; }
      this.rings = this.rings.filter((q) => q.a > 0).slice(-40);
      water.step(dt);
      if (o.style === "dots" && o.layers) this.stepBeads(dt, o);
    }

    /* Flat beads on the sky. They grow, and when they are heavy enough they run down into the water. */
    stepBeads(dt, o) {
      const { rand, beads } = this, most = Math.round((o.raining ? 26 + 40 * o.force : 30 * o.wet) * (o.w / 354));
      if (o.raining && beads.length < most && rand() < dt * lerp(7, 34, o.force)) beads.push({ x: 6 + rand() * (o.w - 12), y: 6 + rand() * (o.edge - 14), r: 0.9, max: 1.7 + Math.pow(rand(), 1.7) * lerp(3.4, 4.6, o.force), v: 0 });
      for (const b of beads) {
        if (b.trail) { b.r -= dt * 0.42; if (b.r < 0.35) b.dead = true; continue; }
        if (!b.v && b.r < b.max) b.r += dt * lerp(0.9, 3.4, o.force) * (o.raining ? 1 : 0);
        if (!b.v && b.r > 4 && rand() < dt * lerp(0.3, 0.9, o.force)) { b.v = 12; b.mark = b.y; }
        if (b.v) {
          b.v = Math.min(lerp(75, 190, o.force), b.v + dt * lerp(60, 210, o.force)); b.y += b.v * dt; b.x += Math.sin(b.y * 0.11 + b.max * 9) * dt * 9;
          if (b.y - b.mark > 9 + 7 * hash(b.mark)) { b.mark = b.y; b.r = Math.max(2.8, b.r - 0.14); beads.push({ x: b.x, y: b.y - b.r * 2.4, r: 1.5, trail: true }); }
          for (const c of beads) if (c !== b && !c.dead && !c.v && Math.hypot(c.x - b.x, c.y - b.y) < c.r + b.r) { c.dead = true; b.r = Math.min(5.6, Math.hypot(b.r, c.r * 0.7)); }
          const y = o.floor(b.x);
          if (b.y > y) { b.dead = true; this.water.hit(clamp(b.x, 0, o.w), b.r * b.r * 9); }
        } else if (!o.raining) { b.r -= dt * (o.wet ? 0.05 : 6); if (b.r < 0.5) b.dead = true; }
      }
      this.beads = beads.filter((b) => !b.dead).slice(-150);
    }
  }

  /* The top edge of the card when it drips: a thin film with a few slow drips. `room` says how low they may go. */
  const filmDrips = (w, room, t, f) => Array.from({ length: Math.round(w / 23) }, (_, i) => { const x = (i + 0.5 + 0.55 * (hash(i + 40) - 0.5)) * (w / Math.round(w / 23)), long = lerp(5, room(x), 0.35 + 0.65 * hash(i + 70)); return { i: i + 200, x, y: lerp(4, long, swell(beat(i + 200, t, f, 2.6))) }; });
  function film(g, w, list, r) {
    g.beginPath(); g.moveTo(-2, -2); g.lineTo(-2, 3);
    for (const d of list) {
      const low = Math.max(3.6, d.y), side = r * 2.3;
      g.lineTo(d.x - side, 3); g.quadraticCurveTo(d.x - r, 3, d.x - r, Math.max(3.4, low - r * 0.4)); g.lineTo(d.x - r, low); g.arc(d.x, low, r, Math.PI, 0, true); g.lineTo(d.x + r, Math.max(3.4, low - r * 0.4)); g.quadraticCurveTo(d.x + r, 3, d.x + side, 3);
    }
    g.lineTo(w + 2, 3); g.lineTo(w + 2, -2); g.closePath(); g.fill();
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
    .alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
    .scene{position:relative;overflow:hidden;color:#fff}
    canvas{position:absolute;left:0;top:0;display:block}
    .hd{position:relative;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0}
    .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:19px}.hd .sub{opacity:.93}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px}
    .fields div{font-size:15px;font-weight:500;line-height:21px;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;line-height:17px}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .scene .fields{position:absolute;left:16px;right:16px;bottom:16px}.scene .fields span{opacity:.88}
    .row{position:absolute;left:16px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:12px;line-height:26px}
    .row span{font-size:13px}.row b{font-size:18px;font-weight:500;font-variant-numeric:tabular-nums}
    section{padding:12px 16px 14px}section+section{margin:0 16px;padding:12px 0 14px;border-top:1px solid var(--divider-color)}
    section .fields span{color:var(--secondary-text-color)}
    .line{display:flex;justify-content:space-between;gap:12px;font-size:13px;line-height:19px;color:var(--secondary-text-color)}.line b{font-weight:500;color:var(--primary-text-color)}
    section svg{display:block;width:100%;margin-top:6px;overflow:visible}
    section text{font-size:12px;fill:var(--secondary-text-color);font-family:inherit}section text.on{fill:var(--primary-text-color);font-weight:500}
    .wet{fill:var(--rain-color,#2389b3)}.none{fill:var(--secondary-text-color);opacity:.45}.ring{fill:none;stroke:var(--primary-text-color);stroke-width:1.5}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
  `;
  const BODY = `<ha-card><div class="alert" id="alert" hidden></div><div class="scene" id="scene"><canvas></canvas><div class="hd" id="hd"></div><div id="rows"></div><div class="fields" id="fields"></div></div><section id="days"></section><section id="totals"></section><div class="msg" id="msg" hidden></div></ha-card>`;

  /* Rows of the layers when the config has none. On the horizon the first layer is always the chart itself. */
  const ROW_DEFAULTS = { layers: ["hour", "today", "week", "month", "year"], both: ["week", "month", "year"], horizon: [] };
  const rowsOf = (c) => (Array.isArray(c.rows) ? c.rows : ROW_DEFAULTS[c.layout]);
  const thick = (v) => 27 + 15.5 * Math.log10(1 + v);

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaRainCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["alert", "scene", "hd", "rows", "fields", "days", "totals", "msg"].map((k) => [k, root.getElementById(k)]));
      this._$.canvas = root.querySelector("canvas"); this._$.card = root.querySelector("ha-card");
      this._width = 0; this._hist = []; this._hours = []; this._days = []; this._key = ""; this._seen = true; this._rain = new Rain();
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.map(String).includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      check("window", config.window, WINDOWS);
      [].concat(config.fields || []).forEach((f) => check("fields", f, FIELDS));
      [].concat(config.rows || []).forEach((f) => check("rows", f, ROWS));
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== ""));
      const old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
      if (!old || old.layout !== this._config.layout || old.rain_style !== this._config.rain_style) this._rain.clear();
      if (!old || ENTITIES.some((k) => old[k] !== this._config[k])) this.forget();
      this._update();
    }

    set hass(hass) {
      const old = this._hass, c = this._config || {};
      this._hass = hass;
      const ids = [...ENTITIES.map((k) => c[k]), "sun.sun"].filter(Boolean), s = c.rate_entity && hass.states[c.rate_entity];
      /* Keep the chart going between two loads of the history */
      if (s && (!old || old.states[c.rate_entity] !== s)) { const t = Date.parse(s.last_updated || s.last_changed || "") || this._now, v = this._mm(c.rate_entity); if (v !== null && (!this._hist.length || t > this._hist[this._hist.length - 1].t)) this._hist.push({ t, v }); }
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return c.layout === "horizon" ? 7 + (c.days ? 2 : 0) + (c.totals ? 1 : 0) : 8; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
    static getStubConfig(hass) { return findSensors(hass); }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._io = new IntersectionObserver((l) => { this._seen = l[l.length - 1].isIntersecting; this._run(); });
      this._io.observe(this);
      this._quiet = matchMedia("(prefers-reduced-motion:reduce)");
      this._timer = setInterval(() => this._update(), MIN);
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      clearInterval(this._timer); cancelAnimationFrame(this._raf);
      this._raf = 0;
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock, forget() drops the history it has loaded. Home Assistant uses neither. */
    get _now() { return this.previewNow || Date.now(); }
    forget() { this._key = ""; this._hist = []; this._hours = []; this._days = []; }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _unitOf(id) { const s = id && this._hass.states[id]; return (s && (s.attributes || {}).unit_of_measurement) || ""; }
    _mm(id) {
      const s = id && this._hass && this._hass.states[id], v = s ? parseFloat(s.state) : NaN;
      return Number.isNaN(v) ? null : Math.max(0, toMm(v, this._unitOf(id)));
    }

    /* The last 25 hours of intensity from the history, and the rain per hour and per day from the long-term statistics */
    async _load() {
      const c = this._config, h = this._hass, now = this._now, tz = this._tz, rate = c.rate_entity, sum = c.daily_entity || c.yearly_entity || c.monthly_entity || c.weekly_entity || c.total_entity;
      if (!h.callWS || (!rate && !sum)) return;
      const key = [rate, sum, Math.floor(now / (5 * MIN))].join();
      if (key === this._key) return;
      this._key = key;
      const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const stats = (period, start) => soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: [sum], period, start_time: iso(start), end_time: iso(now), types: ["change"] }));
      const [hist, hours, days] = await Promise.all([
        rate ? soft(h.callWS({ type: "history/history_during_period", entity_ids: [rate], start_time: iso(now - 25 * HOUR), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false })) : null,
        sum ? stats("hour", now - 10 * DAY) : null,
        sum ? stats("day", dayStart(now, tz, -30)) : null,
      ]);
      if (key !== this._key) return;
      const list = (r, id) => ((r && r[id]) || []).map((q) => ({ t: +q.start, v: Math.max(0, toMm(q.change || 0, this._unitOf(id).split("/")[0])) })).filter((q) => q.t);
      if (hist && hist[rate]) {
        const u = this._unitOf(rate), got = hist[rate].map((q) => { const v = parseFloat(q.s); return { t: (q.lu || q.lc) * 1000, v: Number.isNaN(v) ? 0 : Math.max(0, toMm(v, u)) }; }).filter((q) => q.t).sort((a, b) => a.t - b.t);
        const end = got.length ? got[got.length - 1].t : 0;
        this._hist = [...got, ...this._hist.filter((q) => q.t > end)];
      }
      if (hours) this._hours = list(hours, sum);
      if (days) this._days = list(days, sum);
      this._update();
    }

    /* Every value in millimeters. A missing sensor is worked out from the history when that is possible. */
    _values(m, now, tz) {
      const c = this._config, get = (k) => this._mm(c[ENTITY[k]]), H = this._hist, covers = (list, a) => list.length && list[0].t <= a + HOUR;
      const sum = (list, a) => (covers(list, a) ? list.filter((q) => q.t >= a - MIN).reduce((s, q) => s + q.v, 0) : null), p = parts(now, tz), weekday = (new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() + 6) % 7;
      const last = m.last, fromHours = last && m.exact ? amount(H.length && last.start >= H[0].t ? H : asSteps(this._hours, HOUR), last.start, last.end) : last ? sum(this._days.filter((q) => q.t === last.start), last.start) : null;
      const event = get("event");
      return {
        rate: m.raining ? m.rate : 0,
        hour: get("hour") ?? (covers(H, now - HOUR) ? amount(H, now - HOUR, now) : null),
        h24: get("h24") ?? (covers(H, now - DAY) ? amount(H, now - DAY, now) : sum(this._hours, now - DAY)),
        today: get("today") ?? sum(this._hours, dayStart(now, tz)),
        event: (m.raining || m.since < 6 * HOUR) && event ? event : fromHours,
        week: get("week") ?? sum(this._days, dayStart(now, tz, -weekday)),
        month: get("month") ?? sum(this._days, dayStart(now, tz, 1 - p.day)),
        year: get("year"), total: get("total"), peak: last && last.peak ? last.peak.v : null,
      };
    }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _inches() { const c = this._config, u = c.units; return u === "in" || (u !== "mm" && ENTITIES.some((k) => k !== "state_entity" && c[k] && this._unitOf(c[k]).toLowerCase().startsWith("in"))); }
    _rainText(v, unit = "") {
      if (v === null || v === undefined) return "-";
      return this._inches() ? `${this._number(v / 25.4, 2)}${unit === null ? "" : `\u00a0in${unit}`}` : `${this._number(v, v >= 99.95 ? 0 : 1)}${unit === null ? "" : `\u00a0mm${unit}`}`;
    }
    /* "16:30" or "4:30 PM". On the axis "4 PM" is enough. */
    _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _unit(n, unit) { return new Intl.NumberFormat(this._lang(), { style: "unit", unit, unitDisplay: "long" }).format(n); }
    /* "6 days", "5 hours" */
    _long(ms) { return ms >= DAY ? this._unit(Math.floor(ms / DAY), "day") : ms >= HOUR ? this._unit(Math.floor(ms / HOUR), "hour") : this._unit(Math.max(1, Math.floor(ms / MIN)), "minute"); }
    /* "6 d 17 h" */
    _short(ms) { const d = Math.floor(ms / DAY), h = Math.floor((ms % DAY) / HOUR); return this._raw(d ? "short_days" : "short_hours").replace("{days}", d).replace("{hours}", h); }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, $ = this._$, now = this._now, tz = this._tz, none = !c.rate_entity && !c.daily_entity;
      this._font = "";
      $.msg.hidden = !none;
      if (none) { [$.alert, $.scene, $.days, $.totals].forEach((n) => (n.hidden = true)); put($.msg, esc(this._raw("no_sensor"))); return; }
      $.scene.hidden = false;
      this._load();

      const state = c.state_entity && this._hass.states[c.state_entity], sun = this._hass.states["sun.sun"], rate = this._mm(c.rate_entity);
      const m = read({ now, rate, on: state && state.state === "on", steps: this._hist, hours: this._hours, days: this._days });
      const v = this._values(m, now, tz), p = parts(now, tz), month = this._day(now, tz, { month: "long" }), L = m.last;
      const vars = {
        name: c.name || (this._hass.config || {}).location_name || "", time: this._time(now, tz), rate: this._rainText(m.raining ? m.rate : 0, "/h"), month: month[0].toUpperCase() + month.slice(1), year: p.year,
        peak: v.peak === null ? "-" : this._rainText(v.peak, null), peak_time: L && L.peak ? this._time(L.peak.t, tz) : "-", start: L ? this._time(L.start, tz) : "-", end: L ? this._time(L.end, tz) : "-", date: L ? this._day(L.start, tz) : "-",
        ...Object.fromEntries(["hour", "today", "h24", "event", "week", "total"].map((k) => [k, this._rainText(v[k])])),
      };

      /* Title, one line of detail, and the number on the right */
      let title, detail, num = "", of = "";
      if (m.raining) {
        const strong = m.rate >= 10 && v.hour !== null;
        title = this._tr(`rain_${m.level}`, vars); detail = this._tr(strong ? "detail_hour" : L ? "detail_since" : "detail_today", vars);
        if (rate) { num = vars.rate; of = L && L.peak && now - L.peak.t > 4 * MIN && L.peak.v > m.rate * 1.05 ? this._tr("now_peak", vars) : v.today !== null ? `${vars.today} ${this._tr("now_today", vars)}` : ""; }
      } else if (L && m.exact && m.since < 2 * HOUR) {
        title = this._tr("rain_stopped", vars); detail = this._tr("detail_stopped", vars);
        if (v.today !== null) { num = vars.today; of = this._tr("now_today", vars); }
      } else if (L) {
        title = this._tr("dry_for", { ...vars, time: this._long(m.since) });
        detail = this._tr(!m.exact ? "detail_last_day" : dayNumber(L.end, tz) === dayNumber(now, tz) ? "detail_last_today" : "detail_last", { ...vars, date: this._day(m.exact ? L.end : L.start, tz) });
      } else { title = this._tr("dry_unknown", vars); detail = this._tr("detail_none", vars); }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : ""), head = this._title();
      put($.hd, `<div${tap(c.rate_entity || c.daily_entity)}>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(title)}</div><div class="sub">${esc(detail)}</div></div>`
        + `<div>${head ? `<div class="sub">${esc(vars.time)}</div>` : ""}${num ? `<div class="num">${esc(num)}</div><div class="sub">${esc(of)}</div>` : ""}</div>`);

      this._fit($.hd.querySelector(".big"));

      const alert = rainAlert(c, m.raining ? rate : null);
      $.alert.hidden = !alert;
      if (alert) {
        $.alert.style.background = alert.bg; $.alert.style.color = alert.ink;
        put($.alert, `<b><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>${esc(this._tr("alert_title", { ...vars, level: this._tr(`alert_${alert.key}`, vars) }))}</b><span>${esc(this._tr(`alert_${alert.key}_msg`, vars))}</span>`);
      }

      const name = (k) => this._tr(k === "event" && !m.raining && m.since > 2 * HOUR ? "field_last_event" : `field_${k}`, vars), shown = (k) => (k === "peak" || k === "rate" ? this._rainText(v[k], "/h") : this._rainText(v[k]));
      const cells = (list) => list.map((k) => `<div${tap(c[ENTITY[k]])}><span>${esc(name(k))}</span>${esc(shown(k))}</div>`).join("");
      const view = this._geometry(m, v, now, tz, { name, shown, tap });
      const fields = c.layout === "horizon" ? c.fields || [] : [];
      $.fields.hidden = !fields.length;
      if (fields.length) put($.fields, cells(fields));
      const below = c.layout === "horizon";
      $.days.hidden = !(below && c.days && this._days.length); $.totals.hidden = !(below && c.totals);
      if (!$.days.hidden) put($.days, this._strip(now, tz));
      if (!$.totals.hidden) put($.totals, `<div class="fields">${cells(["week", "month", "year"])}</div>`);

      $.canvas.setAttribute("role", "img"); $.canvas.setAttribute("aria-label", [title, detail, num && `${num} ${of}`].filter(Boolean).join(", "));
      this._view = view;
      this._frozen = false;
      if (!this._stillNow()) this._paint(m.wet > 0 && !this._rain.t ? 1.6 : 0);
      this._run();
    }

    /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
    _title() {
      const c = this._config;
      return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(19, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* The last 30 days, one drop per day. The rounder and bigger, the more it rained. */
    _strip(now, tz) {
      const w = Math.max(200, this._width - 34), y = 31, first = dayNumber(now, tz) - 29, by = new Map(this._days.map((d) => [dayNumber(d.t + HOUR, tz), d.v]));
      const today = this._mm(this._config.daily_entity);
      if (today !== null) by.set(first + 29, today);
      const X = (i) => 9 + (i * (w - 18)) / 29, size = (v) => clamp(2.2 * Math.sqrt(v), 1.7, 10.5);
      let out = "", wet = 0;
      for (let i = 0; i < 30; i++) {
        const v = by.get(first + i) || 0, x = n1(X(i)), r = size(v), q = (k) => n1(r * k);
        if (v >= 0.05) { wet++; out += `<path class="wet" d="M${x} ${n1(y - r * 2.05)}C${n1(+x + r * 0.32)} ${n1(y - r * 1.25)} ${n1(+x + r)} ${n1(y - r * 0.72)} ${n1(+x + r)} ${y}A${q(1)} ${q(1)} 0 1 1 ${n1(+x - r)} ${y}C${n1(+x - r)} ${n1(y - r * 0.72)} ${n1(+x - r * 0.32)} ${n1(y - r * 1.25)} ${x} ${n1(y - r * 2.05)}Z"/>`; }
        else out += `<circle class="none" cx="${x}" cy="${y}" r="1.5"/>`;
        if (i === 29 && v < 0.05) out += `<circle class="ring" cx="${x}" cy="${y}" r="5"/>`;
      }
      for (let i = 0; i < 27; i += 7) { const t = dayStart(now, tz, i - 29) + 12 * HOUR, d = parts(t, tz).day; out += `<text x="${i ? n1(X(i)) : 0}" y="62" text-anchor="${i ? "middle" : "start"}">${esc(!i || d <= 7 ? this._day(t, tz) : d)}</text>`; }
      out += `<text class="on" x="${w}" y="62" text-anchor="end">${esc(this._raw("axis_today"))}</text>`;
      const label = this._tr("days_wet", { days: wet });
      return `<div class="line"><span>${esc(this._raw("days_title"))}</span><b>${esc(label)}</b></div><svg viewBox="0 0 ${w} 66" role="img" aria-label="${esc(`${this._raw("days_title")}, ${label}`)}">${out}</svg>`;
    }

    /* Everything the drawing needs, worked out once per update */
    _geometry(m, v, now, tz, { name, shown, tap }) {
      const c = this._config, $ = this._$, w = this._width - 2, head = $.hd.offsetHeight || 89, sun = this._hass.states["sun.sun"], g = { w, m, layout: c.layout, style: c.rain_style, col: colors(m, sun && sun.state === "below_horizon"), head };
      const rows = [];
      if (c.layout !== "layers") {
        const span = pickWindow(m, c.window) * HOUR, from = now - span, L = c.layout === "both" ? 76 : 86, V = c.layout === "both" ? 50 : 56;
        const steps = span <= 25 * HOUR ? this._hist : span <= 240 * HOUR ? asSteps(this._hours, HOUR) : asSteps(this._days, DAY), n = Math.max(12, Math.round(w / PITCH[c.rain_style])), p = w / n;
        const rate = bins(steps, from, now, n), top = head + 13, peak = Math.max(...rate), full = Math.max(peak, span <= 25 * HOUR ? 8 : span <= 240 * HOUR ? 2.5 : 0.4);
        const sum = rate.reduce((a, q) => a + q, 0) * (span / n / HOUR), rise = V * clamp(Math.sqrt(sum / 18), sum ? 0.42 : 0, 1);
        g.base = top + L + (c.layout === "both" ? 8 + V : 74); g.top = top; g.p = p; g.span = span; g.from = from;
        g.len = rate.map((q) => (q > 0.02 ? Math.max(4, L * Math.sqrt(q / full)) : 0));
        /* The running total, as height over the ground, in steps of 4 pixels */
        const k = Math.max(24, Math.round(w / 4) + 1), fine = bins(steps, from, now, (k - 1) * 2), raw = [0];
        let acc = 0;
        fine.forEach((q, i) => { acc += q; if (i % 2) raw.push(acc); });
        const soft = raw.map((_, i) => { let s = 0, u = 0; for (let j = -3; j <= 3; j++) { const q = clamp(i + j, 0, raw.length - 1), a = 4 - Math.abs(j); s += raw[q] * a; u += a; } return s / u; });
        g.rise = soft.map((q) => (acc ? (q / acc) * rise : 0));
        g.live = (i) => m.raining && g.len[i] > 0 && i >= n - Math.max(3, Math.round(58 / p));
        g.tips = g.len.map((l, i) => ({ i, x: (i + 0.5) * p, y: top + l })).filter((q) => g.live(q.i));
        /* Peak label, only where it doesn't touch the falling drops */
        const best = rate.indexOf(peak);
        if (m.raining && span === DAY && best < n - Math.round(76 / p) && peak > 0.5 && m.last && m.last.peak && Math.abs(m.last.peak.t - (from + ((best + 0.5) * span) / n)) < 1.5 * HOUR) g.peak = { x: clamp((best + 0.5) * p, 18, w - 18), y: top + g.len[best] + 17, text: this._rainText(m.last.peak.v, null) };
        /* Dry spell, measured like on a drawing */
        if (!m.raining && m.exact && m.last && span >= 72 * HOUR && m.since < span) { const a = ((m.last.end - from) / span) * w + 6; if (w - 16 - a > 90) g.gap = { a, b: w - 16, text: this._short(m.since) }; }
        g.ticks = this._ticks(from, now, span, w, tz);
        /* The history rounds: three hours never show less than the last hour does */
        g.sum = span === DAY && v.h24 !== null ? v.h24 : Math.max(sum, v.hour || 0);
        /* Waves need more water above the hours */
        g.dip = Math.round(7 * m.force);
      }
      if (c.layout === "horizon") {
        const lines = Math.ceil((c.fields || []).length / 3);
        g.h = g.base + 24 + (lines ? lines * 48 + 14 : 6);
      } else {
        /* Each row keeps its own color, also when the ones above are empty and stay out */
        const both = c.layout === "both", list = rowsOf(c).map((k, i) => ({ k, color: Math.min(LAYER.length - 1, both ? i + 2 : i) })).filter(({ k }) => v[k] !== null && v[k] !== undefined && (v[k] >= 0.05 || k === "year"));
        let y = both ? g.base + 25 + g.dip : head + (m.raining || m.wet > 0.02 ? 66 : 80);
        g.edges = [];
        const add = (label, value, h, id, color) => { const ink = color < 2 ? "#0a2a36" : "#ffffff"; rows.push(`<div class="row" style="top:${n1(y + h / 2 - 13 + 1)}px;color:${ink}"${tap(id)}><span>${esc(label)}</span><b>${esc(value)}</b></div>`); };
        if (both) {
          const days = g.span / DAY;
          add(days >= 2 ? this._unit(Math.round(days), "day") : this._unit(Math.round(g.span / HOUR), "hour"), this._rainText(g.sum), 26, c.h24_entity || c.rate_entity, 0);
          y += 32;
        } else if (!m.raining && m.wet < 0.02 && v.event) {
          /* The mark that the last rain left */
          g.mark = y - 38;
          rows.push(`<div class="row" style="top:${y - 32}px"><span>${esc(name("event"))}</span><b>${esc(shown("event"))}</b></div>`);
        }
        g.edge = both ? null : y;
        list.forEach(({ k, color }, i) => {
          /* The first layer needs room for its waves */
          const swellRoom = !both && !i ? 11 * m.force : 0, h = thick(v[k]) + swellRoom;
          g.edges.push({ y, color: LAYER[color] }); add(name(k), shown(k), h + swellRoom * 0.7, c[ENTITY[k]], color); y += h;
        });
        g.h = Math.round(y + 5);
        if (!both && !g.edges.length) g.h = g.edge + 10;
      }
      put($.rows, rows.join(""));
      $.scene.style.height = `${Math.round(g.h)}px`;
      $.scene.style.background = c.layout === "horizon" ? g.col[2] : g.edges && g.edges.length ? g.edges[g.edges.length - 1].color : g.col[0];
      return g;
    }

    _ticks(from, now, span, w, tz) {
      const out = [], X = (t) => ((t - from) / span) * w, hours = span / HOUR, step = hours <= 4 ? 1 : hours <= 14 ? 3 : hours <= 30 ? 6 : 0;
      if (step) {
        let t = dayStart(from, tz);
        for (; t < now; t += HOUR) if (t > from && parts(t, tz).hour % step === 0) out.push({ x: X(t), text: this._time(t, tz, true) });
      } else {
        const every = hours <= 80 ? 1 : hours <= 240 ? 2 : 7;
        for (let i = 0, n = 0; i <= 31; i++) { const t = dayStart(from, tz, i); if (t < from || t > now) continue; if (n++ % every === 0) { const d = parts(t + HOUR, tz).day; out.push({ x: X(t), text: out.length && d > every ? String(d) : this._day(t + HOUR, tz) }); } }
      }
      /* Leave room for "Now" and for the edge of the card */
      return out.filter((q) => q.x < w - 58 && q.x > 4);
    }

    /* ---- Drawing ---- */
    _paint(dt) {
      const v = this._view;
      if (!v) return;
      const { w, h, m, col } = v, C = this._$.canvas, d = Math.min(2, window.devicePixelRatio || 1), a = Math.round(w * d), b = Math.round(h * d);
      if (C.width !== a || C.height !== b) { C.width = a; C.height = b; C.style.width = `${w}px`; C.style.height = `${h}px`; }
      const g = C.getContext("2d"), R = this._rain, c = this._config, f = m.force, horizon = v.layout === "horizon", layers = v.layout === "layers", wetGround = horizon && c.reflection && m.wet > 0;
      if (!this._font) this._font = getComputedStyle(this).fontFamily || "sans-serif";
      g.setTransform(d, 0, 0, d, 0, 0);

      /* The surface where drops land */
      R.water.fit(w);
      const wave = (0.7 + 5.2 * f) * m.wet, bed = (x) => { const q = clamp(x / w, 0, 0.9999) * (v.rise.length - 1), i = Math.floor(q); return lerp(v.rise[i], v.rise[i + 1], q - i); };
      const sway = (x, i) => wave * (1 - i * 0.15) * Math.sin(x * (TAU / [118, 148, 177, 236, 354, 420][i % 6]) + (i % 2 ? -1 : 1) * R.t * (0.55 + 1.3 * f) + i * 1.7);
      /* Crests may rise, troughs stay shallow: the first line of text is always under water */
      const push = (x) => { const q = R.water.at(x); return q > 0 ? q / (1 + q / 8) : q; };
      const surface = layers ? (x) => v.edge + sway(x, 0) + push(x) : horizon ? (x) => { const q = bed(x); return v.base - q + R.water.at(x) * clamp(q / 9); } : (x) => v.base - bed(x) + sway(x, 0) * 0.3 + R.water.at(x) * 0.8;
      const floor = wetGround ? (x, z) => v.base + 3 + z * 30 : (x) => surface(x);
      const drips = layers && v.style === "drip" && (m.raining || m.wet > 0), list = drips ? filmDrips(w, this._room(v), R.t, f) : null;
      const o = { w, floor, force: f, wet: m.wet, raining: m.raining, calm: c.motion === "calm", style: v.style, layers, tilt: layers && v.style === "lines", start: layers ? -6 : v.top + 2, dim: layers ? 1 : 0.62, edge: v.edge, drop: layers ? v.edge : v.base - v.top, soft: wetGround,
        few: layers ? (v.style === "dots" ? 0.22 : v.style === "drip" ? 0.4 : 1.25) : wetGround ? 1.15 : 0.6, tips: drips ? (m.raining ? list : []) : layers ? [] : v.tips, slow: drips ? 2.6 : 1 };
      for (let left = dt; left > 1e-4; left -= 1 / 40) R.step(Math.min(left, 1 / 40), o);

      /* Sky */
      const low = horizon ? v.base : layers ? v.edge : v.base, sky = g.createLinearGradient(0, 0, 0, low);
      sky.addColorStop(0, col[0]); sky.addColorStop(1, layers ? mix(col[0], col[1], 0.4) : col[1]); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      if (layers && v.style === "dots") this._drawBeads(g, R, v);
      if (drips) { g.fillStyle = rgba(LAYER[0], 0.96 * clamp(m.wet * 3)); film(g, w, list, lerp(2.6, 3.4, f)); }
      if (v.mark) { g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1.4; g.lineCap = "round"; g.setLineDash([2, 5]); g.beginPath(); g.moveTo(0, v.mark); g.lineTo(w, v.mark); g.stroke(); g.setLineDash([]); }

      const trace = (y) => { let x0 = -6, y0 = y(0); for (let x = 0; x <= w + 11; x += 6) { const y1 = y(clamp(x, 0, w)); g.quadraticCurveTo(x0, y0, (x0 + x) / 2, (y0 + y1) / 2); x0 = x; y0 = y1; } };
      const shape = (y) => { g.beginPath(); g.moveTo(-8, h + 2); g.lineTo(-8, y(0)); trace(y); g.lineTo(w + 8, h + 2); g.closePath(); };
      if (!wetGround) this._drawFall(g, R, v);
      if (!layers) {
        /* The running total rises like water */
        if (horizon && v.rise.some((q) => q > 0)) {
          g.save(); g.beginPath(); g.rect(0, 0, w, v.base); g.clip();
          shape(surface); g.fillStyle = rgba(AQUA, 0.42); g.fill();
          g.beginPath(); g.moveTo(-8, surface(0)); trace(surface); g.strokeStyle = "#a8effa"; g.lineWidth = 2; g.lineJoin = "round"; g.stroke();
          g.restore();
        }
        g.strokeStyle = "rgba(255,255,255,.34)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, v.top); g.lineTo(w, v.top); g.stroke();
        const swells = (i) => (v.live(i) && !this._stillNow() ? swell(beat(i, R.t, f)) : v.live(i) ? 0.6 : 0), full = Math.max(...v.len, 1);
        CHART[v.style](g, { color: horizon ? "#8be6f5" : LAYER[0], len: v.len, p: v.p, top: v.top, t: R.t, live: v.live, bulge: swells, size: (l) => lerp(1.5, Math.min(3.9, v.p * 0.42), l / full) });
        if (v.gap) {
          const y = v.top + 32, mid = (v.gap.a + v.gap.b) / 2;
          this._text(g, v.gap.text, mid, y + 4.5, 13, "center", "#ffffff", 500);
          const half = g.measureText(v.gap.text).width / 2 + 9;
          g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 1.2; g.beginPath();
          for (const [x1, x2] of [[v.gap.a, mid - half], [mid + half, v.gap.b]]) { g.moveTo(x1, y); g.lineTo(x2, y); }
          for (const x of [v.gap.a, v.gap.b]) { g.moveTo(x, y - 5); g.lineTo(x, y + 5); }
          g.stroke();
        }
        if (v.peak) this._text(g, v.peak.text, v.peak.x, v.peak.y, 12, "center", "#ffffff", 500);
      }
      if (horizon) {
        g.fillStyle = col[2]; g.fillRect(0, v.base, w, h - v.base);
        if (wetGround) this._mirror(g, v, R, d);
        g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, v.base); g.lineTo(w, v.base);
        for (const q of v.ticks) { g.moveTo(q.x, v.base); g.lineTo(q.x, v.base + 5); }
        g.stroke();
        this._axis(g, v, v.base + 18, "#ffffff");
        if (wetGround) this._drawFall(g, R, v);
      } else {
        if (!layers) { shape(surface); g.fillStyle = LAYER[0]; g.fill(); this._axis(g, v, v.base + 19 + v.dip, "#0a2a36"); }
        v.edges.forEach((e, i) => { const k = layers ? i : i + 1; shape((x) => e.y + sway(x, k) + push(x) * Math.pow(0.42, k)); g.fillStyle = e.color; g.fill(); });
      }
      /* Splashes, over the water */
      g.fillStyle = rgba(ICE, 0.95); g.beginPath();
      for (const s of R.splash) dot(g, s.x, s.y, s.r);
      g.fill();
    }

    _text(g, s, x, y, size, align, color, weight = 400) { g.font = `${weight} ${size}px ${this._font}`; g.textAlign = align; g.fillStyle = color; g.fillText(s, x, y); }
    _axis(g, v, y, color) {
      g.globalAlpha = 0.9;
      for (const q of v.ticks) this._text(g, q.text, Math.max(16 + (q.text.length > 5 ? 18 : 10), q.x), y, 12, "center", color);
      g.globalAlpha = 1;
      this._text(g, this._raw("axis_now"), v.w - 16, y, 12, "right", color, 500);
    }

    /* How low the drips on the top edge may go without touching the first line of text */
    _room(v) {
      const title = this._title(), long = (s) => s.length * 7 + 22;
      if (!title) return () => 13;
      const left = long(title), right = v.w - long(this._time(this._now, this._tz));
      return (x) => (x < left || x > right ? 12 : 27);
    }

    /* Behind the words the water is faint, below them it comes into full color */
    _behind(y, head) { return lerp(0.14, 0.95, ease((y - head + 8) / 26)); }

    _drawFall(g, R, v) {
      const layers = v.layout === "layers", behind = this._behind;
      for (const q of R.fall) {
        const a = q.a * (layers ? behind(q.y, v.head) : clamp((q.y - v.top + 4) / 10));
        if (a <= 0.01) continue;
        g.beginPath();
        if (v.style === "lines") { const l = lerp(11, 24, v.m.force) * (q.g ? 0.5 : 1), dx = layers ? l * 0.176 : 0; g.moveTo(q.x + dx, q.y - l); g.lineTo(q.x, q.y); g.strokeStyle = rgba(ICE, a); g.lineWidth = q.r * 0.68; g.lineCap = "round"; g.stroke(); continue; }
        if (v.style === "dots") dot(g, q.x, q.y, q.r); else drop(g, q.x, q.y, q.r, 2.5 + (q.v / 430) * 0.9);
        g.fillStyle = rgba(ICE, a); g.fill();
      }
    }

    _drawBeads(g, R, v) {
      for (const b of R.beads) {
        g.fillStyle = rgba(ICE, this._behind(b.y, v.head) * (b.v ? 0.8 : 0.36));
        g.beginPath(); if (b.v) drop(g, b.x, b.y, b.r, 2.2); else dot(g, b.x, b.y, b.r); g.fill();
      }
    }

    /* Wet ground: the picture above the horizon, upside down, broken by the drops that land */
    _mirror(g, v, R, d) {
      const deep = Math.min(92, v.h - v.base), k = 0.5, src = deep / k, M = this._copy || (this._copy = document.createElement("canvas")), s = d / 2, mw = Math.max(1, Math.round(v.w * s)), mh = Math.max(1, Math.round(src * s));
      if (M.width !== mw || M.height !== mh) { M.width = mw; M.height = mh; }
      const q = M.getContext("2d");
      q.clearRect(0, 0, mw, mh); q.drawImage(this._$.canvas, 0, (v.base - src) * d, v.w * d, src * d, 0, 0, mw, mh);
      /* In whole screen pixels, so that no seams show between the slices */
      const far = 1 + v.m.force * 1.5, y0 = Math.round(v.base * d), step = Math.max(2, Math.round(1.5 * d)), rows = Math.round(deep * d);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      for (let y = 0; y < rows; y += step) {
        const down = y / d, off = (Math.sin(down * 0.5 + R.t * 3.1) * (0.4 + down * 0.03) + Math.sin(down * 0.19 - R.t * 1.7) * down * 0.022) * far * d;
        g.globalAlpha = 0.62 * v.m.wet * Math.pow(1 - y / rows, 1.15);
        g.save(); g.translate(0, y0 + y + step); g.scale(1, -1); g.drawImage(M, 0, Math.max(0, mh - ((y + step) / rows) * mh), mw, Math.max(1, (step / rows) * mh), off - 3 * d, 0, (v.w + 6) * d, step); g.restore();
      }
      g.restore(); g.save();
      g.lineWidth = 1.3; g.strokeStyle = ICE;
      for (const r of R.rings) { g.globalAlpha = clamp(r.a) * 0.6; g.beginPath(); g.ellipse(r.x, r.y, r.r + 1, (r.r + 1) * 0.3, 0, 0, TAU); g.stroke(); }
      g.restore();
    }

    _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
    /* Moves only while the card is on screen and there is something to move */
    _run() {
      const v = this._view;
      if (!v || !this.isConnected) return;
      if (this._stillNow()) {
        /* One quiet moment of the same rain */
        if (!this._frozen) { this._frozen = true; this._rain.clear(); this._rain.water.n = 0; this._paint(v.m.wet > 0 ? 2.5 : 0); }
        return;
      }
      if (this._raf || !this._seen) return;
      let last = 0;
      const step = (ts) => {
        const q = this._view, R = this._rain;
        if (!this._seen || !this.isConnected || this._stillNow()) { this._raf = 0; return; }
        if (!q.m.raining && !q.m.wet && !R.fall.length && !R.beads.length && !R.water.h.some((x) => Math.abs(x) > 0.05)) { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        const wait = this._config.motion === "calm" ? 40 : 14;
        if (!last) last = ts - 16;
        if (ts - last < wait) return;
        const dt = Math.min(0.1, (ts - last) / 1000);
        last = ts;
        this._paint(dt);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  /* Only what the chosen layout uses. With the sensors in place, the look comes first. */
  function editorSchema(E, X, c = {}) {
    const layout = c.layout || DEFAULTS.layout, horizon = layout === "horizon", ready = !!(c.rate_entity || c.daily_entity);
    const sensor = (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } }), toggle = (name) => ({ name, selector: { boolean: {} } });
    const choice = (name, list, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: list.map((value) => ({ value: String(value), label: name === "language" && value !== "auto" ? languageName(value) : name === "window" ? E[`w_${value}`] : E[value] })) } } });
    const many = (name, list) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: list.map((value) => ({ value, label: { month: E.monthly_entity, year: E.yearly_entity }[value] || X[`field_${value}`] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      toggle("show_header"),
      { type: "expandable", title: E._sensors, icon: "mdi:weather-pouring", expanded: !ready, schema: [sensor("rate_entity"), { name: "state_entity", selector: { entity: { filter: [{ domain: "binary_sensor" }] } } }, ...["hourly_entity", "daily_entity", "h24_entity", "event_entity", "weekly_entity", "monthly_entity", "yearly_entity", "total_entity"].map(sensor)] },
      { type: "expandable", title: E._look, icon: "mdi:water", expanded: ready, schema: [{ type: "grid", name: "", schema: [choice("layout", OPTIONS.layout), choice("rain_style", OPTIONS.rain_style), choice("motion", OPTIONS.motion), ...(layout === "layers" ? [] : [choice("window", WINDOWS)]), choice("language", OPTIONS.language), choice("units", OPTIONS.units)] }, ...(horizon ? [toggle("reflection")] : [])] },
      { type: "expandable", title: E._show, icon: "mdi:format-list-bulleted", schema: horizon ? [many("fields", FIELDS), toggle("days"), toggle("totals")] : [many("rows", ROWS)] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [toggle("alert"), { type: "grid", name: "", schema: [{ name: "alert_from", selector: { number: { min: 0, max: 100, step: 1, mode: "box" } } }, choice("alert_color", ["level", "red"], true)] }] },
      forecastForm(E),
      texts("rain", "mdi:weather-rainy"), texts("values", "mdi:format-text"), texts("alert", "mdi:alert-outline"),
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined)), config = keep({ ...value, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    if (config.window !== undefined && config.window !== "auto") config.window = +config.window;
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    if (JSON.stringify(config.rows) === JSON.stringify(ROW_DEFAULTS[config.layout || DEFAULTS.layout])) delete config.rows;
    return config;
  }

  class MaiHaRainCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          const value = { ...e.detail.value }, was = { ...DEFAULTS, ...this._config };
          /* A new layout starts with its own rows */
          if (value.layout !== was.layout) delete value.rows;
          /* Home Assistant sends nothing for an emptied field */
          value.name = value.name || "";
          if (value.name === this._place()) delete value.name;
          this._config = tidy(value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      const key = `${lang} ${this._config.layout || DEFAULTS.layout}`;
      if (key !== this._made) {
        const E = EDITOR[lang], X = TEXTS[lang];
        /* The sections that are open at the start stay the same for the whole visit */
        this._start = this._start || { rate_entity: this._config.rate_entity, daily_entity: this._config.daily_entity };
        this._made = key;
        this._form.schema = editorSchema(E, X, { layout: this._config.layout, ...this._start });
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, name: data.name === undefined ? this._place() : data.name || "", rows: rowsOf(data), window: String(data.window), texts: data.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a rain sensor */
  function suggestion(hass, id) {
    const s = hass.states[id], found = findSensors(hass, id);
    if (!s || !/^(sensor|binary_sensor)\./.test(id) || !Object.values(found).includes(id)) return null;
    return { config: { type: `custom:${TAG}`, ...withWeather(hass, found) } };
  }

  /* The color at the lower end of the card: the ground, the deepest layer of water, or the card itself below the fields */
  function floorOf({ _view: v, _$: $ }) {
    if (!v || !$.days.hidden || !$.totals.hidden) return "";
    return v.layout === "horizon" ? v.col[2] : v.edges && v.edges.length ? v.edges[v.edges.length - 1].color : v.col[0];
  }

  MaiHaRainCard.lib = LIB.rain = { CARD, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, FIELDS, ROWS, WINDOWS, ENTITY, ENTITIES, DEFAULTS, ROW_DEFAULTS, toMm, levelOf, force, rainAlert, bins, amount, spell, asSteps, read, pickWindow, findSensors, dayStart, dayNumber, parts, inkOn, editorSchema, tidy, suggestion, Water, Rain };

  if (!customElements.get(TAG)) {
    /* The line about the next rain, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, turning(MaiHaRainCard, "rain", { floor: floorOf, units: (card) => ({ rain_units: card._inches() ? "in" : "mm" }) }));
    customElements.define(`${TAG}-editor`, signed(MaiHaRainCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/rain/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}

/*
 * Elements - Lightning
 * The storm around your home, drawn from two numbers: strikes and distance. For Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-lightning-card";
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("lightning");

  const TEXT_GROUPS = {
    storm: ["storm_close", "storm_coming", "storm_leaving", "storm_area", "storm_over", "quiet", "offline", "detail_count", "detail_thunder", "detail_far", "detail_last_today", "detail_last", "detail_none",
      "detail_offline", "now_ago", "now_just", "now_storm", "now_today", "now_quiet", "strikes_one", "strikes_many", "drift_in", "drift_out", "line_quiet"],
    values: ["field_last30", "field_today", "field_closest", "field_thunder", "thunder_far", "field_speed", "field_arrival", "field_last", "field_year", "field_days", "field_peak_day", "field_year_closest",
      "chart_90", "chart_hours", "chart_days", "period_30", "period_90", "period_365", "axis_60", "axis_30", "axis_now", "axis_today"],
    alert: ["alert_far", "alert_near", "alert_close", "alert_clear", "alert_arrival", "alert_wait", "alert_clear_msg"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    units: ["auto", "km", "mi"],
    look: ["soft", "flat", "line", "stripes"],
    layout: ["both", "horizon", "bolts"],
    light: ["sun", "day", "sunset", "night"],
    motion: ["full", "calm", "still"],
    quiet: ["card", "row", "hidden"],
    alert_from: ["any", "near", "close"],
  };
  const FIELDS = ["last30", "today", "closest", "thunder", "speed", "arrival", "last", "year", "days", "peak_day", "year_closest"];
  const ENTITIES = ["strikes_entity", "distance_entity", "time_entity"];
  /* The sensor that opens when you tap a value */
  const ENTITY = { closest: "distance_entity", thunder: "distance_entity", speed: "distance_entity", arrival: "distance_entity", year_closest: "distance_entity", last: "time_entity" };

  const DEFAULTS = {
    language: "auto", units: "auto", look: "soft", layout: "both", light: "sun", motion: "full", quiet: "card", show_header: true,
    fields: ["last30", "today", "closest"], quiet_fields: ["year", "peak_day", "year_closest"],
    alert: false, alert_from: "any", forecast: true, forecast_days: 7,
  };

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c).join(",")},${clamp(a).toFixed(3)})`;
  /* Value from a table of pairs, [[0, 10], [5, 30]] */
  const table = (l, v) => { let i = 1; while (i < l.length - 1 && l[i][0] < v) i++; const [a, u] = l[i - 1], [b, w] = l[i]; return lerp(u, w, clamp((v - a) / (b - a))); };
  /* Color from a table of pairs, [[0, "#ffffff"], [60, "#000000"]] */
  const along = (l, v) => { let i = 1; while (i < l.length - 1 && l[i][0] < v) i++; const [a, u] = l[i - 1], [b, w] = l[i]; return mix(u, w, (v - a) / (b - a)); };
  const brightness = (c) => { const [r, g, b] = hex(c).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  /* Clock time to milliseconds. Days are allowed to run over: day 0 is the last day of the month before. */
  function wallTime(y, m, d, h, tz) {
    const guess = Date.UTC(y, m - 1, d, h), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; };
    const once = guess - off(guess);
    return guess - off(once);
  }
  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };
  const dayStart = (ms, tz, add = 0) => { const p = parts(ms, tz); return wallTime(p.year, p.month, p.day + add, 0, tz); };
  const dayNumber = (ms, tz) => { const p = parts(ms, tz); return Math.round(Date.UTC(p.year, p.month - 1, p.day) / DAY); };

  /* How high the sun is, in degrees. Good to about half a degree, plenty for the color of a sky. */
  function sunHeight(ms, lat, lon) {
    const R = Math.PI / 180, d = ms / DAY - 10957.5, a = (357.529 + 0.98560028 * d) * R, L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(a) + 0.02 * Math.sin(2 * a)) * R, e = 23.439 * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L)), h = ((280.46062 + 360.98564737 * d + lon) % 360) * R - ra;
    return Math.asin(Math.sin(lat * R) * Math.sin(dec) + Math.cos(lat * R) * Math.cos(dec) * Math.cos(h)) / R;
  }
  /* Light of the scene: -60 at midday, 0 in the evening, 70 at sunset, 110 at night */
  const lightOf = (height) => table([[-90, 110], [-7, 110], [0, 70], [11, 0], [28, -60], [90, -60]], height);
  const LIGHTS = { day: -60, sunset: 62, night: 110 };

  /* ------------------------------------------------------------------ */
  /* The storm, out of two numbers                                       */
  /* ------------------------------------------------------------------ */
  /* Close means 10 km. After a close strike the danger lasts 30 minutes. */
  const CLOSE = 10, NEAR = 20, WAIT = 30, OVER = 180;

  const toKm = (v, unit = "") => v * ({ mi: 1.609344, m: 0.001, ft: 0.0003048, yd: 0.0009144, nmi: 1.852 }[unit.toLowerCase()] || 1);

  /* Strikes between two readings of the counter. A much lower reading means that it started again from zero, as Ecowitt does at midnight. */
  const rise = (was, is) => (was === null || is === was ? 0 : is > was ? is - was : is < was * 0.9 ? is : 0);
  const valueAt = (list, t) => { let v = null; for (const q of list) { if (q.t > t) break; v = q.v; } return v; };
  /* History of the counter and of the distance, as a list of strikes { t, n, km }. The distance can arrive a moment after the counter. */
  function toStrikes(count, distance) {
    const out = [];
    let was = null;
    for (const q of count) {
      if (q.v === null) continue;
      const n = rise(was, q.v);
      if (n > 0) out.push({ t: q.t, n, km: valueAt(distance, q.t + 3e3) });
      was = q.v;
    }
    return out;
  }
  const total = (list) => list.reduce((a, s) => a + s.n, 0);
  const nearest = (list) => { const l = list.filter((s) => s.km !== null).map((s) => s.km); return l.length ? Math.min(...l) : null; };

  /* Is it coming closer, and how fast? A straight line through the distances of the last 40 minutes, where recent strikes count more.
     With too few strikes, or distances all over the place, it says nothing. */
  function drift(strikes, now) {
    const p = strikes.filter((s) => s.km !== null && now - s.t < 40 * MIN).map((s) => ({ x: (s.t - now) / MIN, y: s.km })), none = { trend: 0, speed: null, arrival: null }, n = p.length;
    if (n < 3 || p[n - 1].x - p[0].x < 8) return none;
    p.forEach((q) => (q.w = Math.pow(0.5, -q.x / 11)));
    const W = p.reduce((a, q) => a + q.w, 0), many = (W * W) / p.reduce((a, q) => a + q.w * q.w, 0), mean = (k) => p.reduce((a, q) => a + q.w * q[k], 0) / W, x = mean("x"), y = mean("y");
    const wide = p.reduce((a, q) => a + q.w * (q.x - x) ** 2, 0) / W, slope = p.reduce((a, q) => a + q.w * (q.x - x) * (q.y - y), 0) / W / wide, here = y - slope * x;
    const miss = p.reduce((a, q) => a + q.w * (q.y - here - slope * q.x) ** 2, 0) / W, error = Math.sqrt(miss / wide / Math.max(1, many - 2)), speed = Math.abs(slope) * 60, sure = Math.abs(slope) / Math.max(error, 1e-6);
    if (speed < 5 || sure < 1.8) return none;
    const trend = slope < 0 ? 1 : -1, clear = n >= 4 && sure > 2.6 && speed <= 120, minutes = here / Math.abs(slope);
    return { trend, speed: clear ? speed : null, arrival: clear && trend > 0 && here > CLOSE && minutes <= 120 ? now + minutes * MIN : null };
  }

  /* What is going on. `last` is the last strike that is known, `exact` tells if its time is known or only its day. */
  function read({ now, strikes, days = [], time = null, midnight = now - DAY }) {
    let last = strikes.length ? strikes[strikes.length - 1] : null, exact = true;
    if (time !== null && (!last || time > last.t + HOUR)) last = { t: time, n: 0, km: null };
    const day = [...days].reverse().find((d) => d.n > 0);
    if (!last && day) { last = { t: day.t + DAY / 2, n: day.n, km: null }; exact = false; }
    const ago = (s) => Math.max(0, now - s.t) / MIN, since = last ? ago(last) : Infinity, recent = strikes.filter((s) => ago(s) < WAIT), active = exact && since < WAIT;
    /* This storm, or the last one: strikes with less than an hour between them */
    let i = strikes.length - 1;
    while (i > 0 && strikes[i].t - strikes[i - 1].t <= HOUR) i--;
    const own = i >= 0 ? strikes.slice(i) : [], storm = own.length ? { start: own[0].t, end: own[own.length - 1].t, n: total(own), km: nearest(own) } : null;
    const near = own.filter((s) => s.km !== null && s.km <= CLOSE).pop(), wait = near ? WAIT - ago(near) : 0, today = strikes.filter((s) => s.t >= midnight), way = active ? drift(strikes, now) : { trend: 0, speed: null, arrival: null };
    return { now, last, exact, since, active, over: exact && !active && since < OVER, storm, last30: total(recent), today: total(today), closest: nearest(today), wait: Math.max(0, wait), clear: !!near && wait <= 0 && wait > -WAIT, ...way };
  }
  const titleOf = (m) => (m.active ? (m.last.km !== null && m.last.km <= CLOSE ? "storm_close" : m.trend > 0 ? "storm_coming" : m.trend < 0 ? "storm_leaving" : "storm_area") : m.over ? "storm_over" : "quiet");
  /* Seconds between the flash and the thunder. Beyond some 16 km nobody hears it. */
  const thunder = (km) => (km === null || km > 16 ? null : Math.round(km * 2.915));

  /* Bar on top: neutral, amber within 20 km, red for 30 minutes after a strike within 10 km, then green once nothing strikes within 20 km */
  const BARS = { far: ["#3b4a63", "#ffffff"], near: ["#f6b024", "#2a1d00"], close: ["#cf3520", "#ffffff"], clear: ["#1f7a4d", "#ffffff"] };
  function stormBar(c, m) {
    if (!c.alert) return null;
    const near = m.active && m.last.km !== null && m.last.km <= NEAR, key = m.wait > 0 ? "close" : near ? (m.trend < 0 ? "far" : "near") : m.clear ? "clear" : m.active ? "far" : null, from = { any: ["far", "near", "close", "clear"], near: ["near", "close", "clear"], close: ["close", "clear"] }[c.alert_from] || [];
    return key && from.includes(key) ? { key, bg: BARS[key][0], ink: BARS[key][1] } : null;
  }

  /* The distance sensor keeps its value until the next strike. So the lowest value of a day, or of an hour, can still be the one of the storm before.
     `rows` are hours in order, { t, n, min, max }. An hour without strikes tells which value was waiting there. */
  function closestOf(rows) {
    let best = null;
    rows.forEach((r, i) => {
      if (!(r.n > 0) || r.min === null) return;
      const before = rows[i - 1], after = rows[i + 1], held = before && r.t - before.t <= 1.5 * HOUR && !(before.n > 0) ? before.max : null;
      let km = r.min;
      if (held !== null && Math.abs(r.min - held) < 0.05 && r.max > held + 0.05) km = after && !(after.n > 0) && after.min !== null && after.t - r.t <= 1.5 * HOUR ? Math.min(r.max, after.min) : r.max;
      best = best === null ? km : Math.min(best, km);
    });
    return best;
  }

  /* Sensors by name. One device at a time, the one that has both; Ecowitt counts in "strikes" and comes first. `near` asks for the device of a given sensor. */
  function findSensors(hass, near) {
    const text = (s) => `${s.entity_id} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " "), of = (s, k) => String((s.attributes || {})[k] || "").toLowerCase();
    const list = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("sensor.") && /lightning|thunder|fulmin/.test(text(s)) && !/batter|signal|azimuth|energy/.test(text(s) + of(s, "device_class")));
    const is = {
      time_entity: (s) => of(s, "device_class") === "timestamp",
      distance_entity: (s) => of(s, "device_class") === "distance" || (/distan/.test(text(s)) && /^(km|mi|m)$/.test(of(s, "unit_of_measurement"))),
      strikes_entity: (s) => of(s, "unit_of_measurement") === "strikes" || (/total/.test(of(s, "state_class")) || /count|number|strikes|numero|fulmini/.test(text(s))),
    };
    const device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || s.entity_id.split(".")[1].split("_")[0], groups = {};
    for (const s of list) (groups[device(s)] = groups[device(s)] || []).push(s);
    const pick = (l) => { const out = {}; for (const k of ["time_entity", "distance_entity", "strikes_entity"]) { const s = l.find((q) => !Object.values(out).includes(q.entity_id) && is[k](q)); if (s) out[k] = s.entity_id; } return out; };
    const score = (o) => (o.strikes_entity && o.distance_entity ? 4 : 0) + (o.strikes_entity && of(hass.states[o.strikes_entity], "unit_of_measurement") === "strikes" ? 2 : 0) + (o.time_entity ? 1 : 0);
    const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near)), best = (own.length ? own : Object.values(groups)).map(pick).sort((a, b) => score(b) - score(a))[0] || {};
    return Object.fromEntries(ENTITIES.filter((k) => best[k]).map((k) => [k, best[k]]));
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Every look has a landscape and a chart, and they share     */
  /* these shapes. W is the width of the card that is being drawn, UP    */
  /* the room above the picture when the title needs a second line.      */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2, HY = 192, SCENE = 308;
  let W = 400, UP = 0;
  /* Distance to pixels. On the ground: far strikes sit at the horizon, close ones at our feet. In the sky: far clouds hang low over the horizon. */
  const GROUND = [[0, 88], [5, 72], [10, 53], [20, 31], [30, 17], [40, 7], [70, 0]], SKY = [[0, 150], [5, 104], [10, 76], [20, 45], [30, 27], [40, 14], [70, 3]];
  const onGround = (km) => HY + table(GROUND, km), inClouds = (km) => HY - table(SKY, km), LAYERS = [40, 30, 20, 10, 5];
  /* A bolt starts inside its cloud, but never behind the title */
  const fromCloud = (km) => Math.max(94, inClouds(km) - 5);
  const layerOf = (km) => (km > 30 ? 0 : km > 20 ? 1 : km > 10 ? 2 : km > 5 ? 3 : 4);
  /* The last hour goes from left to right, the house stands after "now" */
  const nowX = () => W - 78, hourX = (minutes) => nowX() - (minutes / 60) * (nowX() - 40);

  const shade = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (const [k, c] of stops) q.addColorStop(clamp(k), c); return q; };
  const disc = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const glow = (g, x, y, r, c, a, flat = 1) => { if (r <= 0 || a <= 0.005) return; g.save(); g.translate(x, y); g.scale(1, flat); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.35, rgba(c, a * 0.42)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const poly = (g, p, c, w, dash = []) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash(dash); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); };
  /* The first part of a line, k from 0 to 1 */
  const part = (p, k) => { if (k >= 1) return p; const n = (p.length - 1) * k, i = Math.floor(n), f = n - i, q = p.slice(0, i + 1); if (p[i + 1]) q.push([lerp(p[i][0], p[i + 1][0], f), lerp(p[i][1], p[i + 1][1], f)]); return q; };
  /* No stars behind the words, where they look like dirt */
  const stars = (g, n, a, h) => { for (let i = 0; i < n; i++) if (hash(i + 3) * h > 92 || (hash(i) * W > 225 && hash(i) * W < W - 110)) disc(g, hash(i) * W, hash(i + 3) * h, hash(i + 7) > 0.88 ? 1.25 : 0.75, rgba("#ffffff", a * (0.3 + 0.7 * hash(i + 9)))); };
  const house = (g, x, y, s, wall, light, warm) => {
    g.fillStyle = wall; g.beginPath(); g.moveTo(x - 13 * s, y); g.lineTo(x - 13 * s, y - 13 * s); g.lineTo(x - 16 * s, y - 13 * s); g.lineTo(x, y - 25 * s); g.lineTo(x + 6 * s, y - 20.4 * s); g.lineTo(x + 6 * s, y - 25 * s); g.lineTo(x + 10 * s, y - 25 * s); g.lineTo(x + 10 * s, y - 17.4 * s); g.lineTo(x + 16 * s, y - 13 * s); g.lineTo(x + 13 * s, y - 13 * s); g.lineTo(x + 13 * s, y); g.fill();
    if (warm) glow(g, x, y - 7 * s, 26 * s, light, 0.5 * warm);
    g.fillStyle = light; g.fillRect(x - 8.5 * s, y - 10.5 * s, 6 * s, 6 * s); g.fillRect(x + 2.5 * s, y - 10.5 * s, 6 * s, 6 * s);
  };

  /* A row of round cloud bellies that drifts and starts again */
  const bumps = (seed, a, b) => { const l = []; let x = 0, i = 0; while (x < 2600) { const w = lerp(a, b, hash(seed * 37 + i)); l.push([x + w / 2, w]); x += w * 0.76; i++; } return { l, long: x }; };
  /* `from`: where it starts to show, because the next cloud covers everything above */
  const belly = (B, y, k, shift, from = -90) => { const p = new Path2D(); p.rect(-20, from, W + 40, Math.max(0, y - from)); for (const [q, w] of B.l) { const x = (((q + shift) % B.long) + B.long) % B.long - 90; if (x > W + 80 || x < -80) continue; p.moveTo(x + w / 2 + 1, y - 1); p.ellipse(x, y - 1, w / 2 + 1, w * k, 0, 0, Math.PI); p.closePath(); } return p; };
  /* Height of a row of clouds: st goes from 0, all gone, to 1, all in place. The first one comes first and leaves last. */
  const row = (k, st) => lerp(-50, inClouds(LAYERS[k]), ease(st * 1.3 - (4 - k) * 0.075)), above = (k, st) => (k < 4 ? row(k + 1, st) - 3 : -90);
  const ridge = (y, a, f, s) => (x) => y - a * (0.62 * Math.sin(x * f + s) + 0.38 * Math.sin(x * f * 2.3 + s * 2.1));
  const land = (fn, h) => { const p = new Path2D(); p.moveTo(-10, h + 10); for (let x = -10; x <= W + 15; x += 5) p.lineTo(x, fn(x)); p.lineTo(W + 15, h + 10); p.closePath(); return p; };
  const HILLS = [[40, 1.6, 0.05, 1], [30, 2.4, 0.036, 2.4], [20, 3.6, 0.026, 4.1], [10, 5, 0.018, 0.6], [5, 5.5, 0.012, 3.3]].map(([km, a, f, s]) => ridge(onGround(km), a, f, s));
  /* The hill we live on, always under the house on the right */
  const home = (x) => SCENE - 22 - 20 * ease((x - W + 250) / 230) - 2 * Math.sin((x - W + 400) * 0.02);

  /* A strike stands on the first hill that would not cover its mark, or in front of our own hill. -1: older than an hour. */
  const place = (s) => { s.x = hourX(s.age); if (s.age > 62) return (s.layer = -1); const y = onGround(s.km) + 3; let k = layerOf(s.km); while (k < 4 && y > HILLS[k + 1](s.x)) k++; return (s.layer = y > home(s.x) ? 5 : k); };

  /* Zigzag with clean corners from the cloud to the ground, and a branch of it */
  const zigzag = (seed, x0, y0, x1, y1) => { const L = Math.max(4, y1 - y0), n = Math.round(clamp(L / 21, 3, 7)), amp = clamp(L * 0.085, 2.4, 11), s = hash(seed * 3.7) < 0.5 ? 1 : -1, p = [[x0, y0]]; for (let i = 1; i < n; i++) { const k = i / n + (hash(seed + i * 7) - 0.5) * (0.36 / n); p.push([lerp(x0, x1, k) + s * (i % 2 ? 1 : -1) * amp * lerp(0.65, 1.15, hash(seed + i * 3)), y0 + L * k]); } p.push([x1, y1]); return p; };
  const twig = (p) => { const i = Math.max(1, Math.floor(p.length * 0.42)), a = p[i], b = p[p.length - 1], L = (b[1] - p[0][1]) * 0.34, d = a[0] > (p[i - 1] || a)[0] ? 1 : -1; return [a, [a[0] + d * L * 0.42, a[1] + L * 0.34], [a[0] + d * L * 0.3, a[1] + L * 0.52], [a[0] + d * L * 0.72, a[1] + L]]; };
  /* Hanging bolt as one line, with the little step back that makes it read as lightning */
  const jag = (x, y0, y1, a, step) => { const L = y1 - y0, n = Math.max(1, Math.round(L / step)), p = [[x + a * 0.6, y0]]; for (let i = 1; i < n; i++) { const y = y0 + (L * i) / n; p.push([x - a, y + 2.4], [x + a * 0.95, y - 2.4]); } p.push([x, y1]); return p; };
  /* Solid bolt: slanted pieces with a notch between them and a sharp tip */
  const solid = (g, x, y0, y1, w, c, pieces) => { const L = y1 - y0, n = pieces || clamp(Math.round(L / 34), 1, 5); if (L <= 0) return; g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) { const end = i === n - 1, wa = w * (1 - (i / n) * 0.55), wb = end ? 0.3 : w * (1 - ((i + 1) / n) * 0.55), oa = wa * 0.4, ob = end ? 0 : -wb * 0.4, ya = y0 + (L * i) / n - (i ? w * 0.42 : 0), yb = y0 + (L * (i + 1)) / n + (end ? 0 : w * 0.42); g.moveTo(x + oa - wa / 2, ya); g.lineTo(x + oa + wa / 2, ya); g.lineTo(x + ob + wb / 2, yb); g.lineTo(x + ob - wb / 2, yb); g.closePath(); } g.fill(); };
  /* What stays after a strike: a straight trace that fades upward, taller when it was closer */
  const stem = (g, x, y, h, c, a, w) => { if (a <= 0.02) return; g.fillStyle = shade(g, 0, y - h, 0, y, [[0, rgba(c, 0)], [1, rgba(c, a)]]); g.fillRect(x - w / 2, y - h, w, h); };
  const stemOf = (km) => table(SKY, km) * 0.55 + table(GROUND, km) * 0.5;

  /* Light after a strike, q seconds after it. The bolt flickers once, the sky only fades: never more than three flashes in a second. */
  const flicker = (q) => (q < 0 ? 0 : q < 0.1 ? 0.35 : q < 0.17 ? 1 : q < 0.23 ? 0.5 : q < 0.32 ? 0.95 : Math.exp(-(q - 0.32) * 2.6));
  const softly = (q) => (q < 0 ? 0 : q < 0.5 ? ease(q / 0.5) : Math.exp(-(q - 0.5) * 1.6));
  const afterglow = (q) => (q < 0.08 ? 0 : q < 0.14 ? (q - 0.08) / 0.06 : Math.exp(-(q - 0.14) * 2.4));

  /* What moves: the clouds, the flash of new strikes, the bolts that grow. `still` jumps straight to the end. */
  class Air {
    constructor() { this.t = 0; this.cover = null; this.clear(); }
    clear() { this.marks = new Map(); this.slots = new Map(); this.edge = null; this.mode = ""; }
    step(dt, v, { still, calm }) {
      this.t += dt; this.calm = calm;
      let busy = false;
      const fast = (k) => (still ? 1 : 1 - Math.exp(-dt * k)), go = (from, to, k, near) => { const n = lerp(from, to, fast(k)); if (Math.abs(n - to) <= near) return to; busy = true; return n; };
      /* Clouds roll in within some seconds when a storm begins */
      this.cover = this.cover === null || still ? v.cover : go(this.cover, v.cover, 0.9, 0.004);
      /* The last strike stays lit, a bit weaker as time goes by. When a new one comes, it leaves only its trace. */
      const ids = new Set();
      for (const s of v.marks) {
        ids.add(s.id);
        const to = s === v.newest ? lerp(0.95, 0.4, clamp(s.age / WAIT)) * (1 - ease((s.age - WAIT) / 10)) : 0;
        let q = this.marks.get(s.id);
        if (!q) this.marks.set(s.id, (q = { hold: s.fresh && !still ? 0 : to, born: [], fresh: !!s.fresh && !still }));
        if (s.fresh > (q.n || 0)) { q.n = s.fresh; if (!still) for (let i = 0; i < Math.min(3, s.flashes); i++) q.born.push(this.t + 0.3 + i * 0.85); }
        q.born = q.born.filter((b) => this.t - b < 4);
        if (q.born.length) busy = true;
        /* The bolt that stays lit takes over once it has struck */
        if (!q.born.length || this.t - q.born[q.born.length - 1] > 0.3) q.hold = go(q.hold, to, 2.6, 0.01);
      }
      for (const id of [...this.marks.keys()]) if (!ids.has(id)) this.marks.delete(id);
      const c = v.chart;
      if (c) {
        if (this.mode !== c.mode) { this.mode = c.mode; this.slots.clear(); this.edge = null; }
        const keep = new Set();
        for (const s of c.slots) {
          keep.add(s.id);
          let q = this.slots.get(s.id);
          if (!q) this.slots.set(s.id, (q = { y: s.fresh && !still ? c.top : s.y, pop: 0, n: 0 }));
          /* The chart waits for the flash in the landscape */
          if (s.fresh > q.n) { q.n = s.fresh; if (!still) q.wait = this.t + 0.3; }
          if (q.wait) { if (this.t < q.wait) { busy = true; continue; } q.wait = 0; q.pop = 1; }
          q.y = go(q.y, s.y, 13, 0.4); q.pop = go(q.pop, 0, 2.4, 0.02);
        }
        for (const id of [...this.slots.keys()]) if (!keep.has(id)) this.slots.delete(id);
        if (c.edge) { if (!this.edge || this.edge.length !== c.edge.length) this.edge = c.edge.slice(); else for (let i = 0; i < c.edge.length; i++) this.edge[i] = go(this.edge[i], c.edge[i], 2.6, 0.3); }
      }
      this.busy = busy;
    }
    /* Every flash of a strike that is running, and how bright its lasting bolt is */
    flashes(s) { const q = this.marks.get(s.id), on = this.calm ? softly : flicker; return q.born.map((b, i) => ({ q: this.t - b, a: on(this.t - b), sky: this.calm ? softly(this.t - b) * 0.5 : afterglow(this.t - b), dx: i === q.born.length - 1 ? 0 : -14 - hash(s.seed + i * 5) * 56 })); }
    hold(s) { return this.marks.get(s.id).hold; }
    /* The mark on the ground comes with the bolt, not before it */
    struck(s) { const q = this.marks.get(s.id); return !(q.fresh && q.born.length && this.t < q.born[0] + 0.1); }
    /* The strongest light of the moment, for a cloud that lights up */
    light(v, from = 0) { let a = 0; for (const s of v.marks) if (layerOf(s.km) >= from) for (const f of this.flashes(s)) a = Math.max(a, f.sky); return a; }
    slot(s) { return this.slots.get(s.id) || { y: s.y, pop: 0 }; }
  }

  const LOOKS = {};
  const byDistance = (km, close, near, far) => (km !== null && km <= CLOSE ? close : km !== null && km <= NEAR ? near : far);

  /* ---- Soft: gradients, round clouds, glowing bolts. Colors follow the light, from midday to night ---- */
  {
    const C = {
      top: [[-60, "#5d7f9f"], [0, "#4a78a6"], [45, "#3f5f94"], [75, "#2c3873"], [110, "#141b48"]], mid: [[-60, "#b9c4cd"], [0, "#c3c6cf"], [45, "#c9a3b0"], [75, "#8d6594"], [110, "#363f7c"]], low: [[-60, "#eee9d6"], [0, "#ffe2a6"], [45, "#ffc08a"], [75, "#ef8d78"], [110, "#6a639c"]],
      near: [[-60, "#4a5c77"], [0, "#46557f"], [45, "#353f72"], [75, "#242b5c"], [110, "#12173a"]], land: [[-60, "#22384a"], [0, "#22304a"], [45, "#1c2747"], [75, "#161d3c"], [110, "#0c1129"]], haze: [[-60, "#7f9fbe"], [0, "#6a80b8"], [45, "#6a70b8"], [110, "#6a70b8"]],
      clearTop: [[-60, "#1b5b99"], [0, "#22558f"], [45, "#2d4c88"], [75, "#28316b"], [110, "#0d1338"]], clearMid: [[-60, "#7db4e0"], [0, "#93b7d3"], [45, "#c39db4"], [75, "#8d6594"], [110, "#2f3873"]], clearLow: [[-60, "#dcebf0"], [0, "#ffe9bd"], [45, "#ffc592"], [75, "#ef9478"], [110, "#5d5891"]],
    };
    const tone = (km) => byDistance(km, "#ff6a52", "#ffc24d", "#c9c1ff"), at = (k, v) => along(C[k], v.light), warm = "#ffd58a";
    const clouds = LAYERS.map((_, k) => bumps(k + 3, [9, 14, 24, 44, 78][k], [17, 27, 46, 84, 140][k])), front = bumps(21, 34, 78), back = bumps(33, 26, 60);
    /* The violet edge keeps the bolt visible on a bright sky */
    const glowing = (g, p, w, a) => { g.save(); g.globalCompositeOperation = "lighter"; for (const [m, q] of [[7, 0.1], [3.6, 0.2]]) poly(g, p, rgba("#9d8fff", a * q), w * m); g.restore(); poly(g, p, rgba("#7b6cf2", a * 0.55), w + 1.8); poly(g, p, rgba("#ffffff", a), w); };
    LOOKS.soft = {
      ground: (v) => at("land", v), edge: "rgba(255,255,255,.16)",
      top(g, v, A, K) {
        const st = A.cover, both = (a, b) => mix(at(a, v), at(b, v), ease(st)), sky = both("clearTop", "top"), mid = both("clearMid", "mid"), low = both("clearLow", "low"), near = at("near", v), soil = at("land", v), haze = at("haze", v), night = ease((v.light - 70) / 40);
        g.fillStyle = shade(g, 0, 0, 0, HY + 6, [[0, sky], [0.42, mix(sky, mid, lerp(0.26, 0.7, st))], [lerp(0.82, 0.6, st), mid], [1, low]]); g.fillRect(0, -UP, W, SCENE + UP);
        const calm = 1 - ease(st * 1.6);
        if (night * calm > 0.02) stars(g, Math.round(W / 5), night * calm, HY - 18);
        if (v.sun !== null && calm > 0.02) { const s = v.sunAt; g.save(); g.globalCompositeOperation = "lighter"; glow(g, s.x, s.y, 74, "#fff0c8", 0.34 * calm); g.restore(); disc(g, s.x, s.y, 11, rgba("#fff8e6", calm)); }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const x = s.x, y1 = onGround(s.km), w = clamp(8.5 / s.km + 0.55, 0.9, 2.5), hold = A.hold(s), old = A.struck(s) ? clamp(1 - s.age / 60) ** 1.1 * (1 - clamp(hold * 0.8)) : 0, p = K.bolt(s);
            if (old > 0.02) { stem(g, x, y1, stemOf(s.km), "#dcd6ff", old * 0.6, 1.1 + w * 0.25); disc(g, x, y1, 1.8 + w * 0.6 + Math.min(1.2, (s.n - 1) * 0.15), rgba(tone(s.km), old * 1.5)); }
            g.save(); g.translate(x, 0);
            const strike = (a, q, sky) => {
              if (sky > 0.02) { const r = clamp(700 / s.km, 34, 165); g.globalCompositeOperation = "lighter"; glow(g, p[0][0], p[0][1] + 8, r, "#cfc6ff", sky * 0.75, 0.6); glow(g, 0, y1, r * 0.5, "#cfc6ff", sky * 0.5, 0.4); g.globalCompositeOperation = "source-over"; }
              if (a > 0.02) { glowing(g, part(p, q / 0.1), w, a); if (p.length > 5 && q > 0.06) poly(g, twig(p), rgba("#ffffff", a * 0.75), w * 0.6); }
            };
            if (hold > 0.02) { strike(hold, 9, hold * 0.22); disc(g, 0, y1, 2.2 + w * 0.5, tone(s.km)); }
            for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a, f.q, f.sky); g.restore(); }
            g.restore();
          }
        };
        LAYERS.forEach((km, k) => {
          const c = mix(mix(mid, low, 0.55), near, [0.1, 0.32, 0.56, 0.8, 1][k]), y = row(k, st);
          if (st > 0.01 && y > -40) { const down = [3, 5, 8, 15, 26][k], up = [13, 18, 31, 28, 60][k]; g.fillStyle = shade(g, 0, y - up, 0, y + down, [[0, mix(c, near, [0.42, 0.5, 0.55, 0.6, 0.2][k])], [1, mix(c, k > 3 ? mid : low, [0.42, 0.38, 0.34, 0.34, 0.24][k])]]); g.fill(belly(clouds[k], y, 0.25, A.t * [0.4, 0.7, 1.2, 2, 3.2][k] + k * 90, above(k, st))); }
          const hill = mix(mix(low, haze, 0.72), soil, [0.1, 0.3, 0.52, 0.74, 0.9][k]), yk = onGround(km); g.fillStyle = shade(g, 0, yk - 4, 0, yk + [12, 18, 28, 30, 40][k], [[0, hill], [1, mix(hill, soil, 0.5)]]); g.fill(K.hills[k]);
          if (night * calm > 0.02 && k < 4) for (let i = 0; i < 7; i++) { const x = (hash(i + k * 31) * 0.5 + hash(k + 90) * 0.5) * (W - 90) + 30; disc(g, x, HILLS[k](x) + 3 + hash(i + k * 17) * [3, 5, 9, 12][k], 0.7 + k * 0.12, rgba("#ffd9a0", 0.75 * night * calm)); }
          strikes(k);
        });
        g.fillStyle = soil; g.fill(K.home); strikes(5); house(g, W - 34, home(W - 34) + 1, 0.92, mix(soil, "#000000", 0.45), warm, lerp(0.35, 0.8, ease((v.light + 20) / 90)));
      },
      low(g, v, A, K) {
        const c = v.chart, { top, gy, h, big } = c, near = at("near", v), low = at("low", v), soil = at("land", v), fl = big ? A.light(v) : 0;
        if (big) {
          const up = mix(at("top", v), near, 0.35); g.fillStyle = shade(g, 0, 0, 0, gy, [[0, up], [0.45, mix(up, at("mid", v), 0.55)], [1, mix(at("mid", v), low, 0.7)]]); g.fillRect(0, -UP, W, h + UP);
          if (fl > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; glow(g, c.nowX, top, 240, "#b9aeff", fl * 0.5, 0.6); g.restore(); }
          for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], `rgba(255,255,255,${q.km === CLOSE ? 0.6 : 0.32})`, 1.1, [3, 5]);
        } else {
          for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], rgba("#ff6a52", 0.75), 1.1, [3, 5]);
          poly(g, [[0, top], [W, top]], "rgba(255,255,255,.38)", 1.2);
          if (!c.year) poly(g, [[c.nowX, top + 2], [c.nowX, gy]], "rgba(255,255,255,.18)", 1);
        }
        for (const s of c.slots) {
          const q = A.slot(s), color = tone(s.km), p = jag(s.x, top - (big ? 6 : 0), q.y, c.wave, big ? 21 : 15), w = 1.5 + Math.min(big ? 1.5 : 1, s.n * (c.year ? 0.02 : 0.35));
          if (q.y < top + 2) continue;
          if (q.pop > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; for (const [e, a] of [[9, 0.12], [5, 0.2]]) poly(g, p, rgba(color, a * q.pop), w + e); g.restore(); }
          poly(g, p, mix(color, "#ffffff", 0.12 + q.pop * 0.88), w);
          if (big) glow(g, s.x, q.y, 9 + q.pop * 16, color, 0.4 + q.pop * 0.3);
          disc(g, s.x, q.y, 1.9 + q.pop * 1.6, mix(color, "#ffffff", 0.35 + q.pop * 0.6));
        }
        if (!big) return;
        g.fillStyle = mix(near, low, 0.22 + fl * 0.3); g.fill(belly(back, top, 0.2, A.t * 1.4 + 40));
        g.fillStyle = shade(g, 0, 0, 0, top + 8, [[0, mix(near, "#0b1030", 0.25)], [1, mix(near, "#b9aeff", 0.06 + fl * 0.3)]]); g.fill(belly(front, top - 8, 0.2, A.t * 2.2));
        g.fillStyle = mix(soil, low, 0.24); g.fill(K.far); g.fillStyle = soil; g.fill(K.here); house(g, c.homeX, K.floor(c.homeX) + 1, 0.8, mix(soil, "#000000", 0.45), warm, 0.6);
      },
    };
  }

  /* ---- Flat: solid layers, no gradients and no glow. In the chart the cloud itself comes down as the storm gets closer ---- */
  {
    const DAYS = ["#f6f0da", "#d3e5d8", "#9cc8c1", "#5f9fa6", "#367888", "#1e5469", "#103a4c"], NIGHTS = ["#3b7385", "#326779", "#29596b", "#214c5e", "#1a4051", "#143444", "#0e2836"];
    const dark = (v) => ease((v.light - 55) / 60), ink = (k, v) => mix(DAYS[k], NIGHTS[k], dark(v)), tone = (km, v) => byDistance(km, "#ff5f3f", "#ffcb2e", dark(v) > 0.3 ? "#fffaf0" : "#1e5469");
    const clouds = LAYERS.map((_, k) => bumps(k + 8, [10, 16, 26, 48, 84][k], [18, 28, 48, 88, 150][k])), low = bumps(43, 40, 74);
    LOOKS.flat = {
      ground: (v) => ink(6, v), edge: "rgba(255,255,255,.14)",
      top(g, v, A, K) {
        const st = A.cover, calm = 1 - ease(st * 1.6), light = LAYERS.map((_, k) => A.light(v, k)), lit = (k) => light[k], tint = (k, c) => mix(c, "#fffbe8", lit(k) * (k > 3 ? 0.18 : 0.32)), clear = mix("#2c7387", "#123b4d", dark(v));
        /* The pale sky of a storm only shows once the first cloud is behind the title */
        g.fillStyle = tint(0, mix(ink(0, v), clear, 1 - ease((st - 0.55) / 0.35))); g.fillRect(0, -UP, W, SCENE + UP);
        if (calm > 0.02) {
          stars(g, Math.round(W / 8), dark(v) * calm, HY - 22);
          if (v.sun !== null) [[62, 3], [45, 2], [30, 1], [16, 0]].forEach(([r, k]) => disc(g, v.sunAt.x, v.sunAt.y, r * v.sunAt.r, rgba(ink(k, v), calm)));
        }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const back = ink(Math.min(6, k + 1), v), x = s.x, y0 = fromCloud(s.km), y1 = onGround(s.km), w = clamp(34 / s.km + 3, 4.2, 11), color = tone(s.km, v), hold = A.hold(s), keep = clamp(1 - s.age / 60) ** 1.1;
            const strike = (a, q) => { if (a <= 0.02) return; const grow = ease(q / 0.14); g.save(); g.globalAlpha = clamp(a); if (grow < 1) { g.beginPath(); g.rect(-W, 0, W * 3, lerp(y0, y1 + 2, grow)); g.clip(); } solid(g, 0, y0, y1 + 1, w, color, clamp(Math.round((y1 - y0) / 32), 2, 5)); g.restore(); }, there = A.struck(s);
            if (there) g.fillStyle = rgba(mix(ink(6, v), back, 0.35), 0.55 * keep * (1 - clamp(hold))); if (there) g.fillRect(x - 0.75, y1 - stemOf(s.km), 1.5, stemOf(s.km));
            g.save(); g.translate(x, 0); if (hold > 0.02) strike(hold > 0.35 ? 1 : hold / 0.35, 9); for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a > 0.3 ? 1 : f.a / 0.3, f.q); g.restore(); } g.restore();
            if (there) disc(g, x, y1, 1.9 + w * 0.22 + Math.min(1.2, (s.n - 1) * 0.15), mix(back, color, 0.25 + keep * 0.8));
          }
        };
        LAYERS.forEach((km, k) => {
          const y = row(k, st);
          if (st > 0.01 && y > -40) { g.fillStyle = tint(k, ink(k + 1, v)); g.fill(belly(clouds[k], y, 0.2, A.t * [0.4, 0.7, 1.2, 2, 3.2][k] + k * 70, above(k, st))); }
          g.fillStyle = tint(k, mix(ink(k + 1, v), ink(6, v), 0.12)); g.fill(K.hills[k]);
          strikes(k);
        });
        g.fillStyle = ink(6, v); g.fill(K.home); strikes(5); house(g, W - 34, home(W - 34) + 1, 0.92, mix("#f6f0da", "#9fc4c0", dark(v) * 0.5), "#ff7a4d", 0);
      },
      low(g, v, A, K) {
        const c = v.chart, { top, gy, h, big } = c, E = c.edge && (A.edge || c.edge), fl = A.light(v), k = big ? 1 : 0.62, edge = (x, off) => { if (!E) return top + off; const q = clamp((x + 10) / 4, 0, E.length - 1.001), i = Math.floor(q); return Math.min(gy - 12, lerp(E[i], E[i + 1], q - i) + off); };
        g.fillStyle = mix(ink(1, v), "#fffbe8", 0.35 * (1 - dark(v)) + fl * 0.4); g.fillRect(0, -UP, W, h + UP);
        for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], rgba(mix(ink(5, v), ink(1, v), 0.3), q.km === CLOSE ? 0.75 : 0.35), 1.2, q.km === CLOSE ? [5, 4] : []);
        const cloud = (off, shift) => { const p = new Path2D(), long = low.long * k; p.moveTo(-10, -90); p.lineTo(W + 10, -90); p.lineTo(W + 10, edge(W + 10, off)); for (let x = W + 10; x >= -10; x -= 4) p.lineTo(x, edge(x, off)); p.closePath(); for (const [q, wide] of low.l) { const w = wide * k, x = (((q * k + shift) % long) + long) % long - 60; if (x > W + 50 || x < -50) continue; const y = edge(x, off) - 3 * k, z = Math.atan2(edge(x + 12, off) - edge(x - 12, off), 24); p.moveTo(x + w * 0.52 * Math.cos(z), y + w * 0.52 * Math.sin(z)); p.ellipse(x, y, w * 0.52, w * 0.2, z, 0, TAU); } return p; };
        g.fillStyle = ink(big ? 3 : 4, v); g.fill(cloud(9 * k, A.t * 0.9 + 25));
        for (const s of c.slots) {
          const q = A.slot(s), color = s.km !== null && s.km <= NEAR ? tone(s.km, v) : mix(ink(4, v), "#ffffff", q.pop * 0.6), w = Math.min(c.pitch * (E ? 0.62 : 0.8), (6.4 + Math.min(3, s.n * (c.year ? 0.05 : 1))) * (big ? 1 : 0.78)) + q.pop * 2.5 * k;
          if (!E) { solid(g, s.x, top - 6 * k, q.y, w, color, big ? 0 : 2); continue; }
          const y0 = edge(s.x, 0), long = (big ? 44 : 23) * clamp((q.y - top) / Math.max(1, s.y - top)) + q.pop * 8 * k;
          if (long > 4) solid(g, s.x, y0 - 6 * k, Math.min(gy + 4, y0 + long), w, color, 2);
        }
        g.fillStyle = mix(big ? ink(5, v) : ink(6, v), "#ffffff", big ? fl * 0.12 : 0); g.fill(cloud(0, A.t * 1.5));
        g.fillStyle = ink(6, v); if (!big) { g.fillRect(0, gy, W, h - gy); return; }
        g.fill(K.here); house(g, c.homeX, K.floor(c.homeX) + 1, 0.86, ink(6, v), "#ffcb2e", 0);
      },
    };
  }

  /* ---- Line: thin strokes in the colors of the theme ---- */
  {
    const tone = (T, km) => byDistance(km, T.hot, T.mid, T.far), clouds = LAYERS.map((_, k) => bumps(k + 14, [11, 17, 28, 50, 92][k], [18, 28, 46, 84, 140][k])), front = bumps(51, 34, 70);
    const home2 = (g, x, y, s, T) => { const p = new Path2D(`M${x - 12 * s} ${y}V${y - 13 * s}H${x - 15 * s}L${x} ${y - 25 * s}L${x + 15 * s} ${y - 13 * s}H${x + 12 * s}V${y}`); g.fillStyle = T.bg; g.fill(p); g.fillStyle = T.win; g.fillRect(x - 6.5 * s, y - 10 * s, 5 * s, 5 * s); g.fillRect(x + 1.5 * s, y - 10 * s, 5 * s, 5 * s); g.strokeStyle = T.ink; g.lineWidth = 1.7; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(p); };
    const ring = (g, x, y, a, b, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.stroke(); };
    LOOKS.line = {
      ground: () => "", edge: "var(--divider-color)",
      top(g, v, A, K) {
        const T = v.theme, st = A.cover, calm = 1 - ease(st * 1.6); g.fillStyle = T.bg; g.fillRect(0, -UP, W, SCENE + UP);
        if (calm > 0.02) {
          g.save(); g.globalAlpha = calm;
          if (v.sun !== null) { const s = v.sunAt; ring(g, s.x, s.y, 11, 11, T.mid, 1.8); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; poly(g, [[s.x + Math.cos(a) * 16, s.y + Math.sin(a) * 16], [s.x + Math.cos(a) * 20.5, s.y + Math.sin(a) * 20.5]], T.mid, 1.6); } }
          else for (let i = 0; i < W / 40; i++) { const x = ((i + 0.2 + 0.6 * hash(i + 2)) * W) / Math.floor(W / 40 + 1), y = 104 + hash(i + 3) * 66, r = hash(i + 7) > 0.6 ? 3.4 : 2.2, c = mix(T.bg, T.ink, 0.45 + 0.3 * hash(i + 9)); poly(g, [[x - r, y], [x + r, y]], c, 1.3); poly(g, [[x, y - r], [x, y + r]], c, 1.3); }
          g.restore();
        }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const x = s.x, y1 = onGround(s.km), p = K.bolt(s), keep = clamp(1 - s.age / 60), color = tone(T, s.km), wide = clamp(8 / s.km + 0.8, 1.1, 2.4), hold = A.hold(s), dot = 1.3 + wide * 0.7 + Math.min(1.2, (s.n - 1) * 0.15);
            const there = A.struck(s);
            if (there && hold < 0.98) stem(g, x, y1, stemOf(s.km), color, keep * 0.75 * (1 - hold), 1.3);
            g.save(); g.translate(x, 0);
            const strike = (a, q) => { if (a <= 0.02) return; g.save(); g.globalAlpha = clamp(a); poly(g, part(p, q / 0.12), color, wide * (1 + a * 0.35)); if (q > 0.1 && p.length > 5) poly(g, twig(p), color, wide * 0.7); g.restore(); };
            if (hold > 0.02) strike(hold > 0.4 ? 1 : hold / 0.4, 9);
            for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a, f.q); if (f.q > 0.12) { g.globalAlpha = clamp(f.a); ring(g, 0, y1, 5 + (1 - f.a) * 16, 2 + (1 - f.a) * 5, color, 1.2); } g.restore(); }
            if (there) { g.globalAlpha = clamp(0.3 + keep * 0.9); disc(g, 0, y1, dot + 0.8, T.bg); disc(g, 0, y1, dot, color); }
            g.restore();
          }
        };
        LAYERS.forEach((km, k) => {
          const c = mix(T.soft, T.ink, [0, 0.12, 0.3, 0.6, 1][k]), y = row(k, st), w = [0.9, 1, 1.2, 1.5, 1.8][k];
          if (st > 0.01 && y > -40) { const b = belly(clouds[k], y, 0.2, A.t * [0.4, 0.7, 1.2, 2, 3][k] + k * 70); g.strokeStyle = c; g.lineWidth = w * 2; g.stroke(b); g.fillStyle = mix(T.bg, T.soft, [0.1, 0.16, 0.22, 0.3, 0.42][k] * (T.dark ? 0.7 : 1)); g.fill(b); }
          g.fillStyle = T.bg; g.fill(K.hills[k]); g.strokeStyle = c; g.lineWidth = w; g.stroke(K.hills[k]);
          strikes(k);
        });
        g.fillStyle = T.bg; g.fill(K.home); g.strokeStyle = T.ink; g.lineWidth = 1.8; g.stroke(K.home); strikes(5); home2(g, W - 34, home(W - 34), 0.95, T);
      },
      low(g, v, A, K) {
        const c = v.chart, T = v.theme, { top, gy, h, big } = c; g.fillStyle = T.bg; g.fillRect(0, -UP, W, h + UP);
        for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], q.km === CLOSE ? T.hot : T.soft, 1, q.km === CLOSE ? [4, 4] : []);
        if (!big) poly(g, [[0, top], [W, top]], T.soft, 1.2);
        for (const s of c.slots) {
          const q = A.slot(s), color = tone(T, s.km), r = 2 + Math.min(big ? 3 : 1.4, s.n * (c.year ? 0.03 : 0.8)) * (big ? 1 : 0.7);
          if (q.y < top + 2) continue;
          poly(g, jag(s.x, top - (big ? 2 : 0), q.y, c.wave, big ? 22 : 15), color, 1.6 + q.pop); disc(g, s.x, q.y, r + 1.6, T.bg); disc(g, s.x, q.y, r, color);
          if (q.pop > 0.06) { g.save(); g.globalAlpha = q.pop; ring(g, s.x, q.y, r + 3 + (1 - q.pop) * 11, r + 3 + (1 - q.pop) * 11, color, 1.4); g.restore(); }
        }
        if (!big) { if (!c.year) poly(g, [[c.nowX, top + 2], [c.nowX, gy]], T.soft, 1); return; }
        const b = belly(front, top - 6, 0.2, A.t * 1.6); g.strokeStyle = T.ink; g.lineWidth = 3.6; g.stroke(b); g.fillStyle = mix(T.bg, T.soft, T.dark ? 0.3 : 0.42); g.fill(b);
        poly(g, [[0, gy], [W, gy]], T.ink, 1.8); home2(g, c.homeX, gy, 0.86, T);
      },
    };
  }

  /* ---- Stripes: no clouds and no hills, every stripe is 5 km ---- */
  {
    const RAMP = ["#ffd6a3", "#f7a884", "#de8390", "#b76ca0", "#8a5fae", "#6352a8", "#453f92", "#2e3177", "#1e2460"], ink = (i, v) => mix(RAMP[i], "#0a0f33", ease((v.light - 60) / 60) * 0.5), tone = (km) => byDistance(km, "#ff6448", "#ffc13d", "#ffffff"), base = (v) => mix(ink(8, v), "#070a26", 0.45), EDGES = [45, 40, 35, 30, 25, 20, 15, 10, 5];
    LOOKS.stripes = {
      ground: base, edge: "rgba(255,255,255,.14)",
      top(g, v, A) {
        const st = A.cover, calm = 1 - ease(st * 1.2), hit = EDGES.map(() => 0);
        for (const s of v.marks) for (const f of A.flashes(s)) { const i = clamp(Math.floor((45 - s.km) / 5), 0, 8); hit[i] = Math.max(hit[i], f.sky); }
        const rows = EDGES.map((km, i) => { const c = ink(i, v), bright = i > 4 ? "#bdb6ff" : "#fff3d8"; return { up: mix(mix(c, bright, hit[i] * (i > 6 ? 0.4 : 0.6)), ink(Math.max(0, i - 2), v), calm * (i > 5 ? 0.45 : 0.75)), down: mix(mix(c, "#070a26", 0.34), bright, hit[i] * (i > 6 ? 0.4 : 0.6)), y: inClouds(km), z: onGround(km) }; });
        g.fillStyle = ink(0, v); g.fillRect(0, -UP, W, SCENE + UP);
        for (const r of rows) { g.fillStyle = r.up; g.fillRect(0, -UP, W, r.y + UP); }
        if (calm > 0.02) { stars(g, Math.round(W / 9), ease((v.light - 75) / 30) * calm, inClouds(20)); if (v.sun !== null) disc(g, v.sunAt.x, v.sunAt.y, 15, rgba("#fff3dc", calm)); }
        for (const r of rows) { g.fillStyle = r.down; g.fillRect(0, r.z, W, SCENE - r.z); }
        for (const s of [...v.marks].sort((a, b) => b.km - a.km)) {
          if (s.layer < 0) continue;
          const x = s.x, y0 = fromCloud(s.km), y1 = onGround(s.km), w = clamp(34 / s.km + 3, 4.2, 11), hold = A.hold(s), keep = clamp(1 - s.age / 60) ** 1.1, r = (2 + w * 0.26 + Math.min(1.2, (s.n - 1) * 0.15)) * 1.25;
          const strike = (a, q) => { if (a <= 0.02) return; const grow = ease(q / 0.14); g.save(); g.globalAlpha = clamp(a); if (grow < 1) { g.beginPath(); g.rect(-W, 0, W * 3, lerp(y0, y1 + 2, grow)); g.clip(); } solid(g, 0, y0, y1 + 1, w, s.km > 30 && v.light < 70 ? "#5a3a96" : "#ffffff", clamp(Math.round((y1 - y0) / 32), 2, 5)); g.restore(); }, there = A.struck(s);
          if (there) { g.fillStyle = rgba("#ffffff", 0.42 * keep * (1 - clamp(hold))); g.fillRect(x - 0.9, y1 - stemOf(s.km), 1.8, stemOf(s.km)); }
          g.save(); g.translate(x, 0); if (hold > 0.02) strike(hold > 0.4 ? 1 : hold / 0.4, 9); for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a > 0.3 ? 1 : f.a / 0.3, f.q); g.restore(); }
          if (there) { g.fillStyle = rgba(tone(s.km), 0.25 + keep * 0.9); g.beginPath(); g.moveTo(0, y1 - r); g.lineTo(r, y1); g.lineTo(0, y1 + r); g.lineTo(-r, y1); g.fill(); }
          g.restore();
        }
        house(g, W - 34, SCENE - 34, 0.92, "#ffffff", "#ff8a5c", 0);
      },
      low(g, v, A) {
        const c = v.chart, { top, gy, h, big } = c, n = big ? 8 : 4, step = (gy - top) / n, km = 40 / n, hit = Array(n).fill(0);
        for (const s of v.marks) for (const f of A.flashes(s)) for (let i = 0; i < clamp(Math.ceil((40 - s.km) / km), 1, n); i++) hit[i] = Math.max(hit[i], f.sky);
        g.fillStyle = base(v); g.fillRect(0, -UP, W, h + UP);
        for (let i = 0; i < n; i++) { g.fillStyle = mix(mix(ink(7, v), ink(5, v), 0.1 + (i / n) * 0.44), "#ffffff", hit[i] * 0.16); g.fillRect(0, top + i * step + 0.75, W, step - 1.5); }
        const y20 = top + (gy - top) * 0.5, y10 = top + (gy - top) * 0.75;
        for (const s of c.slots) {
          const q = A.slot(s), y1 = q.y; if (y1 < top + 2) continue;
          const z = (y) => clamp((y - top) / (y1 - top)), lit = (color) => mix(color, "#ffffff", q.pop), fill = g.createLinearGradient(0, top, 0, y1);
          for (const [a, color] of [[0, "#c5bdff"], [z(y20), "#8f82f2"], [z(y20) + 1e-4, "#ffc13d"], [z(y10), "#ffc13d"], [z(y10) + 1e-4, "#ff6448"], [1, "#ff6448"]]) if (a <= 1) fill.addColorStop(a, lit(color));
          solid(g, s.x, top, y1, Math.min(c.pitch * 0.62, 5 + Math.min(4, s.n * (c.year ? 0.05 : 1.1))) * (big ? 1 : 0.85) + q.pop * 2, fill, big ? 0 : clamp(Math.round((y1 - top) / 20), 1, 3));
        }
        g.fillStyle = base(v); for (let i = 0; i <= n; i++) g.fillRect(0, top + i * step - 0.9, W, 1.8); g.fillRect(0, gy, W, h);
        if (big) house(g, c.homeX, gy, 0.86, "#ffffff", "#ff8a5c", 0);
      },
    };
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
    .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:20px}
    .bar b{display:flex;align-items:center;gap:10px;font-weight:500}.bar span{font-size:13px}svg{flex:none}
    .body,.row{transition:opacity .2s}
    .body{position:relative;display:flex;flex-direction:column;color:var(--ink);--ink:#fff;--dim:rgba(255,255,255,.88)}
    .line{--ink:var(--primary-text-color);--dim:var(--secondary-text-color)}
    .hd{position:absolute;left:0;right:0;top:0;z-index:1;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0}
    .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:19px}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
    .scene,.chart{position:relative;overflow:hidden}.chart.whole{order:-1}
    canvas{display:block}
    .mk{position:absolute;transform:translate(-50%,-50%);font-size:12px;line-height:14px;white-space:nowrap}
    .mk.at{transform:translateY(-50%);font-size:11px}.mk.now{font-weight:500}
    .soft .scene .at{text-shadow:0 0 2px rgba(18,20,46,.85),0 0 4px rgba(18,20,46,.85)}.soft .chart .at{text-shadow:0 0 2px var(--ground),0 0 3px var(--ground),0 0 4px var(--ground),0 0 5px var(--ground)}.soft .chart:not(.whole) .at{color:#ffb3a5}
    .flat .at,.stripes .scene .at{border-radius:4px;padding:1px 6px;font-weight:500;background:rgba(16,58,76,.94)}.stripes .scene .at{background:rgba(12,14,48,.72)}
    .line .at{background:var(--paper);padding:0 4px;margin-left:-4px;color:var(--dim)}.chart .at{font-weight:500}.line .chart .mk{color:var(--dim)}.line .chart .now{color:var(--ink)}.line .chart .hot{color:var(--hot)}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:10px 16px 12px}
    .fields div{font-size:15px;font-weight:500;line-height:20px;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;line-height:16px;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .cap{display:flex;justify-content:space-between;gap:12px;padding:10px 16px 6px;border-top:1px solid var(--edge);font-size:13px;line-height:19px}
    .row{display:flex;align-items:center;gap:10px;padding:12px 16px;font-size:13px;line-height:19px}
    .row b{font-size:15px;font-weight:500;white-space:nowrap}.row span{margin-left:auto;text-align:right;color:var(--secondary-text-color)}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8f82f2;outline-offset:2px}
  `;
  const BODY = `<ha-card><div class="bar" id="bar" hidden></div><div class="row" id="row" hidden></div><div class="body" id="body"><div class="hd" id="hd"></div><div class="scene" id="scene"><canvas id="sky"></canvas><div id="skyMarks"></div></div><div class="fields" id="fields"></div><div class="cap" id="cap"></div><div class="chart" id="chart"><canvas id="bolts"></canvas><div id="boltMarks"></div></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
  const BOLT = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7,2V13H10V22L17,10H13L17,2H7Z"/></svg>`;

  /* Any CSS color as hex. A see-through one lies on `under`. */
  function toHex(color, under) {
    if (/^#[0-9a-f]{6}$/i.test(color || "")) return color;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color || "#010203";
    const c = String(g.fillStyle), q = (c.match(/[\d.]+/g) || []).map(Number);
    if (/^#[0-9a-f]{6}$/i.test(c)) return c === "#010203" ? under : c;
    return q.length === 4 ? mix(under, `#${q.slice(0, 3).map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("")}`, q[3]) : under;
  }

  /* The closest strike of a past day never changes, so it is worked out once for all cards on the page */
  const CLOSEST = new Map();

  /* Strikes in the landscape: one mark per minute and distance */
  function marksOf(strikes, now) {
    const by = new Map();
    for (const s of strikes) {
      if (s.km === null || now - s.t > 64 * MIN) continue;
      const id = `${Math.floor(s.t / MIN)} ${n1(s.km)}`, m = by.get(id) || { id, t: s.t, km: Math.max(1, s.km), n: 0, fresh: 0, flashes: 0, seed: Math.floor(s.t / 1000) % 99991 };
      m.n += s.n;
      if (s.live && now - s.t < 2 * MIN) { m.fresh = s.live; m.flashes = s.n; }
      by.set(id, m);
    }
    return [...by.values()];
  }

  /* The chart: one bolt per slot of time, as long as the closest strike in it. Minutes during a storm, days when it is quiet. */
  function slotsOf(list, { from, now, size, X, Y, origin = 0 }) {
    const by = new Map();
    for (const s of list) {
      if (s.t < from || !(s.n > 0)) continue;
      const k = Math.floor((s.t - origin) / size), b = by.get(k) || { id: k, x: X(Math.min(now, origin + (k + 0.5) * size)), km: null, n: 0, fresh: 0 };
      b.n += s.n; if (s.km !== null) b.km = b.km === null ? s.km : Math.min(b.km, s.km);
      if (s.live && now - s.t < 2 * MIN) b.fresh = s.live;
      by.set(k, b);
    }
    return [...by.values()].map((b) => ({ ...b, y: Y(b.km === null ? 34 : b.km) }));
  }

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaLightningCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["bar", "row", "body", "hd", "scene", "sky", "skyMarks", "fields", "cap", "chart", "bolts", "boltMarks", "msg"].map((k) => [k, root.getElementById(k)]));
      this._$.card = root.querySelector("ha-card");
      this._width = 0; this._seen = true; this._air = new Air(); this._serial = 0; this._answered = false; this._since = Date.now();
      /* Home Assistant keeps the card alive while it hides itself */
      this.connectedWhileHidden = true;
      this.forget();
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.includes(value)) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      for (const key of ["fields", "quiet_fields"]) [].concat(config[key] || []).forEach((f) => check(key, f, FIELDS));
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== "")), old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
      if (!old || ["look", "layout"].some((k) => old[k] !== this._config[k])) { this._air.clear(); this._kitKey = ""; }
      if (!old || ENTITIES.some((k) => old[k] !== this._config[k])) this.forget();
      this._update();
    }

    set hass(hass) {
      const old = this._hass, c = this._config || {};
      this._hass = hass;
      this._listen();
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || old.themes !== hass.themes || ENTITIES.some((k) => c[k] && old.states[c[k]] !== hass.states[c[k]])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return { both: 10, horizon: 7, bolts: 7 }[c.layout]; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
    static getStubConfig(hass) { return findSensors(hass); }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._io = new IntersectionObserver((l) => { this._seen = l[l.length - 1].isIntersecting; this._run(); });
      this._io.observe(this);
      this._quiet = matchMedia("(prefers-reduced-motion:reduce)");
      this._timer = setInterval(() => this._update(), MIN);
      this._late = setTimeout(() => this._update(), 1600);
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      clearInterval(this._timer); clearTimeout(this._late); cancelAnimationFrame(this._raf);
      this._raf = 0;
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock, forget() drops what was loaded. Home Assistant uses neither. */
    get _now() { return this.previewNow || Date.now(); }
    forget() { this._past = []; this._live = []; this._end = 0; this._loaded = false; this._days = []; this._first = null; this._count = null; this._key = this._yearKey = ""; }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _state(key) { const id = this._config && this._config[key]; return (id && this._hass && this._hass.states[id]) || null; }
    _value(key) { const s = this._state(key), v = s ? parseFloat(s.state) : NaN; return Number.isNaN(v) ? null : key === "distance_entity" ? toKm(v, (s.attributes || {}).unit_of_measurement) : v; }
    get _strikes() { return this._live.length ? [...this._past, ...this._live] : this._past; }

    /* Strikes that arrive while the card is open. The distance can follow a moment after the counter. */
    _listen() {
      const s = this._state("strikes_entity"), v = this._value("strikes_entity"), when = (q) => Date.parse(q.last_updated || q.last_changed || "") || this._now;
      if (v !== null) {
        const n = rise(this._count, v);
        /* Only what somebody can see flashes. Otherwise all the strikes in between would flash together later. */
        if (n > 0) this._live.push({ t: when(s), n, km: this._value("distance_entity"), live: this._seen && !document.hidden ? ++this._serial : 0 });
        this._count = v;
      }
      const last = this._live[this._live.length - 1], d = this._state("distance_entity");
      if (last && d && Math.abs(when(d) - last.t) < 3e3) last.km = this._value("distance_entity");
    }

    async _load() {
      const c = this._config, h = this._hass, now = this._now, tz = this._tz, a = c.strikes_entity, b = c.distance_entity, unit = ((this._state("distance_entity") || {}).attributes || {}).unit_of_measurement;
      if (!h.callWS || !a || !b) return;
      const iso = (t) => new Date(t).toISOString(), ask = (q) => Promise.resolve(h.callWS(q)).catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const statistics = (period, from, to) => ask({ type: "recorder/statistics_during_period", statistic_ids: [a, b], period, start_time: iso(from), end_time: iso(to), types: ["change", "min", "max"], units: { distance: "km" } });
      const rows = (r) => { const by = new Map(); for (const [id, set] of [[a, (o, q) => (o.n = Math.max(0, Math.round(q.change || 0)))], [b, (o, q) => { o.min = q.min ?? null; o.max = q.max ?? null; }]]) for (const q of (r && r[id]) || []) { const t = +q.start, o = by.get(t) || { t, n: 0, min: null, max: null }; set(o, q); by.set(t, o); } return [...by.values()].sort((x, y) => x.t - y.t); };

      /* The last 25 hours, strike by strike */
      const key = [a, b, Math.floor(now / ((this._strikes.length ? 5 : 30) * MIN))].join();
      if (key !== this._key) {
        this._key = key;
        ask({ type: "history/history_during_period", entity_ids: [a, b], start_time: iso(now - 25 * HOUR), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false }).then((r) => {
          this._answered = true;
          if (!r || !r[a] || key !== this._key) return this._update();
          const list = (id, f) => (r[id] || []).map((q) => { const v = parseFloat(q.s); return { t: Math.round((q.lu || q.lc) * 1000), v: Number.isNaN(v) ? null : f(v) }; }).filter((q) => q.t).sort((x, y) => x.t - y.t);
          const count = list(a, (v) => v);
          this._past = toStrikes(count, list(b, (v) => toKm(v, unit)));
          this._end = count.length ? count[count.length - 1].t : 0;
          /* Strikes that came in after the last line of the history stay. The others are in it, but the card saw their distance first. */
          for (const s of this._live) { const same = this._past.find((q) => Math.abs(q.t - s.t) < 50); if (same) { same.live = s.live; if (s.km !== null) same.km = s.km; } }
          this._live = this._live.filter((s) => s.t > this._end + 1);
          this._loaded = true;
          this._update();
        });
      }

      /* A year, day by day. Only on days when the distance is in doubt it looks at the hours. */
      const yearKey = [a, b, Math.floor(now / HOUR)].join();
      if (yearKey === this._yearKey) return;
      this._yearKey = yearKey;
      const list = rows(await statistics("day", dayStart(now, tz, -365), now));
      if (yearKey !== this._yearKey || !list.length) return;
      this._first = list[0].t;
      const midnight = dayStart(now, tz), stormy = list.map((d, i) => ({ d, before: list[i - 1] })).filter(({ d }) => d.n > 0 && d.t < midnight);
      this._days = stormy.map(({ d }) => ({ t: d.t, n: d.n, km: d.min }));
      this._update();
      await Promise.all(stormy.map(async ({ d, before }, i) => {
        if (d.min === null || (before && !(before.n > 0) && before.max !== null && d.min < before.max - 0.05)) return;
        const id = `${b} ${d.t}`;
        if (!CLOSEST.has(id)) CLOSEST.set(id, statistics("hour", d.t - HOUR, dayStart(d.t + 12 * HOUR, tz, 1)).then((r) => closestOf(rows(r).map((q) => (q.t < d.t ? { ...q, n: 0 } : q)))));
        const km = await CLOSEST.get(id);
        if (km !== null && this._days[i] && this._days[i].t === d.t) this._days[i] = { ...this._days[i], km };
      }));
      this._update();
    }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars = {}) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _number(v) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: 0, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _miles() {
      const u = this._config.units, s = this._state("distance_entity");
      return u === "mi" || (u !== "km" && (s ? String((s.attributes || {}).unit_of_measurement || "").toLowerCase() === "mi" : ((this._hass.config || {}).unit_system || {}).length === "mi"));
    }
    _distance(km, unit) { return km === null || km === undefined ? "-" : `${this._number(this._miles() ? km / 1.609344 : km)}\u00a0${unit || (this._miles() ? "mi" : "km")}`; }
    /* Rounded to 5, because it is an estimate */
    _speed(v) { return v === null ? "-" : this._distance((Math.round((this._miles() ? v / 1.609344 : v) / 5) * 5 || 5) * (this._miles() ? 1.609344 : 1), this._miles() ? "mph" : "km/h"); }
    _count30(n) { return this._tr(n === 1 ? "strikes_one" : "strikes_many", { n: this._number(n) }).replace(" ", "\u00a0"); }
    /* "16:30" or "4:30 PM". On the axis "4 PM" is enough. */
    _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _daysLong(n) { return new Intl.NumberFormat(this._lang(), { style: "unit", unit: "day", unitDisplay: "long" }).format(n); }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected) return;
      const c = this._config, $ = this._$, now = this._now, tz = this._tz, none = !c.strikes_entity || !c.distance_entity;
      $.msg.hidden = !none;
      if (none) { this._hide(false); [$.bar, $.row, $.body].forEach((n) => (n.hidden = true)); this._view = null; put($.msg, esc(this._raw("no_sensor"))); return; }
      this._load();

      const midnight = dayStart(now, tz), stamp = this._state("time_entity"), time = stamp ? Date.parse(stamp.state) : NaN, off = (s) => !s || s.state === "unavailable";
      const m = read({ now, strikes: this._strikes, days: this._days, time: Number.isNaN(time) ? null : time, midnight }), offline = off(this._state("strikes_entity")) || off(this._state("distance_entity"));
      /* Without a history the counter itself knows today, because Ecowitt starts it again at midnight */
      if (!this._loaded && !m.today) m.today = this._value("strikes_entity") || 0;
      /* Nothing is said before the history has answered, or the card would open with "No lightning" in the middle of a storm */
      const wait = !this._answered && !!this._hass.callWS && Date.now() - this._since < 1500;
      $.body.style.opacity = $.row.style.opacity = wait ? 0 : 1;
      /* A quiet day can be one line, or nothing at all. While you edit the dashboard, or when the sensor is off, it stays. */
      const calm = !m.active && !m.over, small = calm && c.quiet !== "card";
      this._hide(small && c.quiet === "hidden" && !offline && !this.preview);
      if (this.hidden) { this._view = null; return; }

      const Y = this._year(m, now, tz, midnight), L = m.last, gone = L ? dayNumber(now, tz) - dayNumber(L.t, tz) : 0, sound = L && m.active ? thunder(L.km) : null;
      const vars = {
        name: this._title(), time: this._time(now, tz), last30: this._count30(m.last30), today: this._number(m.today), closest: this._distance(m.closest), distance: L ? this._distance(L.km) : "-",
        last: L && m.exact ? this._time(L.t, tz) : "-", date: L ? this._day(L.t, tz, { month: "long", day: "numeric" }) : "-", min: Math.max(1, Math.floor(m.since)), thunder: sound === null ? "-" : `${sound}\u00a0s`,
        speed: this._speed(m.speed), arrival: m.arrival ? this._time(Math.round(m.arrival / (5 * MIN)) * 5 * MIN, tz) : "-", wait: Math.max(1, Math.ceil(m.wait)), days: this._number(Y.days), period: this._raw(`period_${Y.span}`),
      };
      const title = offline ? "offline" : titleOf(m), titleText = this._tr(title, vars), fields = (calm ? c.quiet_fields : c.fields) || [];
      const detail = offline ? "detail_offline" : m.active ? (L.km === null || !fields.includes("last30") ? "detail_count" : sound === null ? "detail_far" : "detail_thunder") : !L ? "detail_none" : m.exact && (gone === 0 || m.over) ? "detail_last_today" : "detail_last", detailText = this._tr(detail, vars);
      let num = "", of = "";
      if (m.active && L.km !== null) { num = vars.distance; of = this._tr(m.since < 1 ? "now_just" : "now_ago", vars); }
      else if (m.over && m.storm) { num = this._count30(m.storm.n); of = this._tr("now_storm", vars); }
      else if (L && gone > 0) { num = this._daysLong(gone); of = this._tr("now_quiet", vars); }
      else if (L && m.today) { num = this._count30(m.today); of = this._tr("now_today", vars); }

      const bar = offline ? null : stormBar(c, m);
      $.bar.hidden = !bar;
      if (bar) {
        $.bar.style.background = bar.bg; $.bar.style.color = bar.ink;
        const side = bar.key === "close" ? "alert_wait" : bar.key === "clear" ? "alert_clear_msg" : m.arrival ? "alert_arrival" : "";
        put($.bar, `<b>${BOLT}${esc(this._tr(`alert_${bar.key}`, vars))}</b>${side ? `<span>${esc(this._tr(side, vars))}</span>` : ""}`);
      }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : ""), head = this._title();
      $.row.hidden = !small; $.body.hidden = small;
      if (small) {
        this._view = null;
        put($.row, `${BOLT}<b${tap(c.strikes_entity)}>${esc(titleText)}</b><span>${esc(!offline && L && gone > 0 ? this._tr("line_quiet", { ...vars, days: this._daysLong(gone) }) : detailText)}</span>`);
        return;
      }
      if (!this._width) return;
      put($.hd, `<div${tap(c.strikes_entity)}>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(titleText)}</div><div class="sub">${esc(detailText)}</div></div>`
        + `<div${num ? tap(c.distance_entity) : ""}>${head ? `<div class="sub">${esc(vars.time)}</div>` : ""}${num ? `<div class="num">${esc(num)}</div><div class="sub">${esc(of)}</div>` : ""}</div>`);
      this._fit($.hd.querySelector(".big"));

      const shown = { ...vars, thunder: !m.active ? "-" : sound === null ? (L.km === null ? "-" : this._raw("thunder_far")) : vars.thunder, last: gone > 0 && L ? this._day(L.t, tz) : vars.last, year: this._count30(Y.n), peak_day: Y.peak ? this._day(Y.peak.t + 12 * HOUR, tz) : "-", year_closest: this._distance(Y.km) };
      $.fields.hidden = !fields.length;
      put($.fields, fields.map((k) => `<div${tap(c[ENTITY[k]] || c.strikes_entity)}><span>${esc(this._tr(`field_${k}`, vars))}</span>${esc(shown[k])}</div>`).join(""));

      const v = this._geometry(m, Y, now, tz, calm);
      $.cap.hidden = c.layout !== "both";
      if (c.layout === "both") put($.cap, calm ? `<div>${esc(vars.period)}</div><div>${esc(this._tr("chart_days", vars))}</div>` : `<div>${esc(v.chart.hours === 1.5 ? this._raw("chart_90") : this._tr("chart_hours", { hours: v.chart.hours }))}</div><div>${m.speed !== null ? esc(this._tr(m.trend > 0 ? "drift_in" : "drift_out", vars)) : ""}</div>`);
      for (const [node, words] of [[$.sky, [titleText, detailText, num && `${num} ${of}`]], [$.bolts, [calm ? `${vars.period}, ${this._tr("chart_days", vars)}` : titleText]]]) { node.setAttribute("role", "img"); node.setAttribute("aria-label", words.filter(Boolean).join(", ")); }
      this._view = v;
      this._paint(0);
      this._run();
    }

    /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
    _title() {
      const c = this._config;
      return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
    }

    /* Hiding, the way Home Assistant's own cards do it */
    _hide(on) {
      if (!!this.hidden === on) return;
      this.style.display = on ? "none" : ""; this.toggleAttribute("hidden", on);
      this.dispatchEvent(new CustomEvent("card-visibility-changed", { bubbles: true, composed: true, detail: { value: !on } }));
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(19, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* The last months: 30 days, 90 or a year, whatever the station has already seen */
    _year(m, now, tz, midnight) {
      const age = this._first === null ? 0 : (now - this._first) / DAY, span = age <= 31 ? 30 : age <= 92 ? 90 : 365, from = dayStart(now, tz, -span), today = m.today > 0 && (this._loaded || m.exact) ? [{ t: midnight, n: m.today, km: m.closest }] : [];
      const list = [...this._days.filter((d) => d.t >= from && d.t < midnight), ...today];
      return { span, from, list, days: list.length, n: total(list), km: nearest(list), peak: list.reduce((a, d) => (!a || d.n > a.n ? d : a), null) };
    }

    _theme() {
      const s = getComputedStyle(this._$.card), dark = !!(this._hass.themes || {}).darkMode, under = dark ? "#1c1c1c" : "#ffffff", bg = toHex(s.backgroundColor, under), night = brightness(bg) < 0.3, ink = toHex(s.color, night ? "#e1e1e1" : "#212121");
      return { bg, ink, dark: night, soft: mix(bg, ink, 0.25), far: night ? "#a79eff" : "#7468ee", mid: night ? "#ffb938" : "#d98a00", hot: night ? "#ff6a52" : "#e4412b", win: "#ffc53d" };
    }

    /* Everything the drawing needs, worked out once per update */
    _geometry(m, Y, now, tz, calm) {
      const c = this._config, $ = this._$, w = $.body.clientWidth || this._width - 2, where = this._hass.config || {}, height = where.latitude === undefined ? 40 : sunHeight(now, where.latitude, where.longitude), light = LIGHTS[c.light] ?? lightOf(height);
      W = w;
      /* On clear days the sun stands as high as it really is, squeezed below the title */
      const up = c.light === "day" ? 40 : c.light === "sunset" ? 2 : c.light === "night" ? -20 : height, r = Math.min(1, w / 400), v = { w, light, m, top: c.layout !== "bolts", sun: up > -1 ? up : null, sunAt: { x: w / 2, y: HY - 6 - 48 * clamp(up / 45), r }, cover: m.exact ? 1 - ease((m.since - 25) / 25) : 0, marks: marksOf(this._strikes, now), theme: this._theme(), chart: null, up: clamp(($.hd.offsetHeight || 89) - 89, -19, 80) };
      for (const s of v.marks) s.age = Math.max(0, now - s.t) / MIN;
      v.newest = v.marks.reduce((a, s) => (!a || s.t >= a.t ? s : a), null);

      let room = v.up;
      const label = (text, x, y, cls = "") => `<div class="mk ${cls}" style="left:${n1(x)}px;top:${n1(y + room)}px">${esc(text)}</div>`, distance = (km, x, y, hot) => label(this._distance(km), x, y, hot ? "at hot" : "at");
      $.scene.hidden = !v.top;
      if (v.top) put($.skyMarks, calm || !v.marks.some((s) => s.age < 62) ? "" : [40, 20, 10, 5].map((km) => distance(km, 16, onGround(km))).join("") + `<div class="mk at" style="left:16px;top:${SCENE - 14 + v.up}px;font-size:12px;background:none;padding:0;margin:0;font-weight:400;text-shadow:none;color:inherit">${esc(this._raw("axis_60"))}</div>` + label(this._raw("axis_30"), hourX(30), SCENE - 14) + label(this._raw("axis_now"), nowX(), SCENE - 14, "now"));

      $.chart.hidden = c.layout === "horizon";
      if (c.layout !== "horizon") {
        const big = c.layout === "bolts", flat = c.look === "flat", stripes = c.look === "stripes", top = big ? 90 : flat ? 8 : 5, gy = big ? 252 : 76, h = big ? 294 : 104, right = w - (big ? 54 : 38), left = 16, low = flat && !big && !calm, pad = big ? (flat ? 10 : 14) : low ? 0 : 8, floor = low ? gy - 14 : gy, wide = right - left;
        const yOf = stripes ? (km) => Math.max(top + (gy - top) * 0.075, top + ((40 - Math.min(40, km)) / 40) * (gy - top)) : (km) => floor - (Math.min(40, km) / 40) ** 0.8 * (floor - top - pad);
        let from, size, list, hours = 0, origin = 0, ticks = [];
        if (calm) {
          const days = [1, 2, 3, 4, 7, 14].find((d) => (wide / Y.span) * d >= 6) || 14;
          from = Y.from; size = days * DAY; list = Y.list.map((d) => ({ ...d, t: d.t + DAY / 2 })); origin = from;
        } else {
          hours = m.active ? 1.5 : [1.5, 3, 6, 12, 24].find((q) => now - (m.storm ? m.storm.start : m.last.t) <= q * HOUR) || 24;
          from = now - hours * HOUR; size = ([1, 2, 3, 4, 5, 10, 15, 20, 30, 60].find((q) => (wide / (hours * 60)) * q >= 14) || 60) * MIN; list = this._strikes;
        }
        const X = (t) => right - ((now - t) / (now - from)) * wide, slots = slotsOf(list, { from: calm ? from : from - size, now, size, X, Y: yOf, origin }), pitch = (wide / (now - from)) * size;
        const lines = (stripes ? [] : c.look === "line" && big ? [30, 20, CLOSE] : big || flat ? [20, CLOSE] : [CLOSE]).map((km) => ({ km, y: yOf(km) }));
        room = big ? v.up : 0;
        v.chart = { big, top, gy, h, up: room, nowX: right, homeX: w - 25, slots, pitch, wave: Math.min(big ? 3.9 : 3, pitch * 0.25), lines, year: calm, hours, mode: `${calm} ${hours} ${size} ${big} ${w}` };
        /* During a storm the cloud of the flat look hangs as low as the storm is close */
        if (flat && !calm) v.chart.edge = Array.from({ length: Math.ceil((w + 24) / 4) + 1 }, (_, i) => { const x = Math.min(right, i * 4 - 10); let a = 0, b = 1e-4; for (const s of slots) { const e = Math.exp(-(((s.x - x) / 28) ** 2)); a += e * (40 - Math.min(40, s.km === null ? 34 : s.km)); b += e; } return Math.max(big ? top - 6 : top, yOf(40 - a / Math.max(b, 0.8))); });

        const axis = big ? gy + 26 : gy + 14, out = (stripes ? (big ? [30, 20, 10] : [20, 10]).map((km) => [km, yOf(km) - (big ? 7 : 6)]) : lines.map((q) => [q.km, q.y - (flat ? 0 : big ? 9 : 8)])).filter(([km]) => big || km === CLOSE).map(([km, y]) => distance(km, 16, y, km === CLOSE));
        if (calm) ticks = this._dates(Y, now, tz, X, right);
        else if (hours === 1.5) ticks = [[this._raw("axis_60"), X(now - HOUR)], [this._raw("axis_30"), X(now - 30 * MIN)]];
        else { const step = { 3: 1, 6: 2, 12: 3, 24: 6 }[hours]; for (let t = dayStart(from, tz); t < now; t += HOUR) if (t > from && parts(t, tz).hour % step === 0 && X(t) > 24 && X(t) < right - 46) ticks.push([this._time(t, tz, true), X(t)]); }
        put($.boltMarks, out.join("") + ticks.map(([s, x]) => label(s, x, axis)).join("") + (calm && Y.span === 365 ? "" : label(this._raw(calm ? "axis_today" : "axis_now"), right, axis, "now")));
        $.chart.style.height = `${h + room}px`; $.chart.className = `chart${big ? " whole" : ""}`;
      }
      $.body.className = `body ${c.look}`;
      const look = LOOKS[c.look];
      const ground = look.ground(v);
      v.ground = ground; $.body.style.background = ground; $.body.style.setProperty("--ground", ground || v.theme.bg); $.body.style.setProperty("--edge", look.edge); $.body.style.setProperty("--paper", v.theme.bg); $.body.style.setProperty("--hot", v.theme.dark ? "#ff8a73" : "#c4301b");
      return v;
    }

    /* Months under a year, dates under less */
    _dates(Y, now, tz, X, right) {
      const out = [];
      if (Y.span === 365) {
        const p = parts(Y.from, tz);
        for (let i = 0; i <= 12; i++) { const a = Math.max(Y.from, wallTime(p.year, p.month + i, 1, 0, tz)), b = Math.min(now, wallTime(p.year, p.month + i + 1, 1, 0, tz)); if (b - a > 14 * DAY) out.push([this._day((a + b) / 2, tz, { month: "narrow" }), X((a + b) / 2)]); }
        return out;
      }
      const every = Y.span === 30 ? 7 : 21;
      for (let i = every; i < Y.span; i += every) { const t = dayStart(now, tz, -i) + 12 * HOUR; if (X(t) > 34 && X(t) < right - 34) out.push([this._day(t, tz), X(t)]); }
      return out;
    }

    /* ---- Drawing ---- */
    /* Shapes that stay the same as long as the card has this size */
    _kit(v) {
      const key = `${v.w} ${this._config.look} ${v.chart ? v.chart.h : 0}`;
      if (key !== this._kitKey) {
        const gy = v.chart ? v.chart.gy : 0, flat = this._config.look === "flat", floor = flat ? ridge(gy + 6, 4, 0.014, 1) : ridge(gy + 9, 4, 0.012, 5), bolts = new Map();
        this._kitKey = key;
        this._shapes = { hills: HILLS.map((f) => land(f, SCENE)), home: land(home, SCENE), floor, here: land(floor, v.chart ? v.chart.h : 0), far: land(ridge(gy + 1, 5, 0.017, 2), v.chart ? v.chart.h : 0),
          bolt: (s) => { if (bolts.size > 300) bolts.clear(); if (!bolts.has(s.id)) bolts.set(s.id, zigzag(s.seed + 11, (hash(s.seed + 60) - 0.5) * 26, fromCloud(s.km), 0, onGround(s.km))); return bolts.get(s.id); } };
      }
      return this._shapes;
    }
    _pen(canvas, w, h, up) {
      const d = clamp(window.devicePixelRatio || 1, 1, 2), a = Math.round(w * d), b = Math.round((h + up) * d);
      if (canvas.width !== a || canvas.height !== b) { canvas.width = a; canvas.height = b; canvas.style.width = `${w}px`; canvas.style.height = `${h + up}px`; }
      const g = canvas.getContext("2d");
      UP = up; g.setTransform(d, 0, 0, d, 0, up * d); g.clearRect(0, -up, w, h + up);
      return g;
    }
    _paint(dt) {
      const v = this._view, A = this._air, c = this._config, now = this._now;
      if (!v) return;
      W = v.w;
      for (const s of v.marks) { s.age = Math.max(0, now - s.t) / MIN; place(s); }
      A.step(dt, v, { still: this._stillNow(), calm: c.motion === "calm" });
      const K = this._kit(v), look = LOOKS[c.look];
      if (v.top) look.top(this._pen(this._$.sky, v.w, SCENE, v.up), v, A, K);
      /* The small chart only moves when something happens in it */
      if (v.chart && (!dt || A.busy || v.chart.big || c.look === "flat")) look.low(this._pen(this._$.bolts, v.w, v.chart.h, v.chart.up), v, A, K);
    }

    _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
    /* Moves only while the card is on screen and there is a storm. A calm sky stands still. */
    _run() {
      if (!this._view || !this.isConnected || this._stillNow() || this._raf || !this._seen) return;
      let last = 0;
      const step = (ts) => {
        const A = this._air;
        if (!this._view || !this._seen || !this.isConnected || this._stillNow() || (!A.busy && !(A.cover > 0.01))) { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        /* Clouds are slow, so they get few frames. A flash gets all of them. */
        const calm = this._config.motion === "calm", wait = A.busy ? (calm ? 40 : 14) : calm ? 125 : 48;
        if (!last) last = ts - 16;
        if (ts - last < wait) return;
        const dt = Math.min(0.15, (ts - last) / 1000);
        last = ts;
        this._paint(dt);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  function editorSchema(E, X, ready) {
    const sensor = (name, more = {}) => ({ name, selector: { entity: { filter: [{ domain: "sensor", ...more }] } } }), toggle = (name) => ({ name, selector: { boolean: {} } });
    const choice = (name) => ({ name, selector: { select: { mode: "dropdown", options: OPTIONS[name].map((value) => ({ value, label: name === "language" && value !== "auto" ? languageName(value) : E[value] })) } } });
    const many = (name) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: E[`f_${value}`] || X[`field_${value}`] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      toggle("show_header"),
      { type: "expandable", title: E._sensors, icon: "mdi:flash", expanded: !ready, schema: [sensor("strikes_entity"), sensor("distance_entity"), sensor("time_entity", { device_class: "timestamp" })] },
      { type: "expandable", title: E._look, icon: "mdi:palette", expanded: ready, schema: [{ type: "grid", name: "", schema: ["look", "layout", "light", "motion", "language", "units"].map(choice) }] },
      { type: "expandable", title: E._show, icon: "mdi:format-list-bulleted", schema: [many("fields"), choice("quiet"), many("quiet_fields")] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [toggle("alert"), choice("alert_from")] },
      forecastForm(E),
      texts("storm", "mdi:weather-lightning"), texts("values", "mdi:format-text"), texts("alert", "mdi:alert-outline"),
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined)), config = keep({ ...value, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    return config;
  }

  class MaiHaLightningCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          /* Home Assistant sends nothing for an emptied field */
          const value = { ...e.detail.value, name: e.detail.value.name || "" };
          if (value.name === this._place()) delete value.name;
          this._config = tidy(value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
        /* The sections that are open at the start stay the same for the whole visit */
        this._ready = !!(this._config.strikes_entity && this._config.distance_entity);
      }
      if (lang !== this._made) {
        const E = EDITOR[lang], X = TEXTS[lang];
        this._made = lang;
        this._form.schema = editorSchema(E, X, this._ready);
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a lightning sensor */
  function suggestion(hass, id) {
    const found = findSensors(hass, id);
    if (!hass.states[id] || !Object.values(found).includes(id) || !found.strikes_entity || !found.distance_entity) return null;
    return { config: { type: `custom:${TAG}`, ...withWeather(hass, found) } };
  }

  MaiHaLightningCard.lib = LIB.lightning = { CARD, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, FIELDS, ENTITIES, DEFAULTS, LOOKS, toKm, rise, toStrikes, drift, read, titleOf, thunder, stormBar, closestOf, findSensors, marksOf, slotsOf, sunHeight, lightOf, dayStart, dayNumber, parts, flicker, softly, afterglow, editorSchema, tidy, suggestion };

  if (!customElements.get(TAG)) {
    /* The line about the next storm, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, turning(MaiHaLightningCard, "lightning", { floor: (card) => (card._view || {}).ground, plain: (card) => card._config.look === "line", units: (card) => ({ wind_units: card._miles() ? "mph" : "km/h" }) }));
    customElements.define(`${TAG}-editor`, signed(MaiHaLightningCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/lightning/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}

/*
 * Elements - Plants
 * Soil moisture of up to five plants on one shared ground, for Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-plant-card";
  const MAX = 5;
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("plant");
  const TEXT_GROUPS = {
    alert: ["alert_names", "alert_count", "alert_dry", "alert_urgent", "wet_names", "wet_count", "wet_message"],
    title: ["all_happy", "all_fine", "thirsty_one", "thirsty_many", "thirsty_all", "soaked_one", "soaked_many", "detail_many", "detail_wet", "detail_one", "detail_none"],
    state: ["state_withered", "state_wilting", "state_okay", "state_good", "state_thriving", "state_soaked", "state_unknown"],
    watered: ["watered_on", "watered_now", "watered_unknown"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    look: ["scene", "plain"],
    ground: ["auto", "soil", "shelf"],
    percent: ["below", "above", "none"],
    states: ["5", "3", "smooth"],
    watered: ["both", "ago", "date", "weekday", "date_time", "calendar", "none"],
    motion: ["full", "still"],
  };
  const DEFAULTS = {
    language: "auto", show_header: true, look: "scene", ground: "auto", percent: "below", states: "5", motion: "full",
    dry_below: 20, thriving_above: 60, too_wet_above: 90, watered: "both", watering_rise: 8,
    alert: true, alert_color: "level", alert_wet: true, alert_wet_color: "blue", forecast: true, forecast_days: 7,
  };
  const FLOWER_COLORS = ["red", "orange", "yellow", "pink", "purple", "blue", "white"], POT_COLORS = ["terracotta", "cream", "white", "indigo", "sage", "yellow", "pink", "black"];

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(color) {
    const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so it can be mixed. Unknown colors become the fallback. */
  function toHexColor(color, fallback = "#cf3a3a") {
    if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    if (typeof document === "undefined") return fallback;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color;
    return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
  }
  /* Flower and pot colors by name. Any CSS color works too. */
  const COLORS = { red: "#e0433f", orange: "#f0803c", yellow: "#f9b91c", pink: "#f07fae", purple: "#8b6fd6", blue: "#3373bd", white: "#ffffff", terracotta: "#cf7044", cream: "#f3ede1", indigo: "#2b4c7e", sage: "#8fae8b", black: "#33383b" };


  /* ------------------------------------------------------------------ */
  /* Plants and moisture                                                 */
  /* ------------------------------------------------------------------ */
  /* From dry to happy, with the health that is drawn */
  const HEALTH = { withered: 0, wilting: 0.27, okay: 0.54, good: 0.8, thriving: 1, soaked: 1, unknown: 0.55 };
  const limitsOf = (c, p) => { const num = (v, d) => (v === undefined || v === null || v === "" || Number.isNaN(+v) ? d : +v), dry = clamp(num(p.dry_below, +c.dry_below), 0, 99); const happy = clamp(num(p.thriving_above, +c.thriving_above), dry + 1, 100); return { dry, happy, wet: clamp(num(p.too_wet_above, +c.too_wet_above), happy, 100) }; };

  /* Half of the dry limit is urgent. Between dry and thriving there are two steps. A wet limit of 100 is never passed. */
  function stateOf(value, { dry, happy, wet = 100 }, states = "5") {
    if (value === null) return "unknown";
    if (value > wet) return "soaked";
    if (states === "3") return value < dry ? "wilting" : value < happy ? "okay" : "thriving";
    return value < dry / 2 ? "withered" : value < dry ? "wilting" : value < (dry + happy) / 2 ? "okay" : value < happy ? "good" : "thriving";
  }
  function healthOf(value, limits, states = "5") {
    if (value === null) return HEALTH.unknown;
    if (states === "3") return { wilting: 0.12, okay: 0.66, thriving: 1, soaked: 1 }[stateOf(value, limits, "3")];
    if (states !== "smooth") return HEALTH[stateOf(value, limits)];
    const { dry, happy } = limits, P = [[0, 0], [dry / 2, 0.14], [dry, 0.42], [(dry + happy) / 2, 0.68], [happy, 1], [101, 1]];
    for (let i = 1; i < P.length; i++) if (value <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; return b[0] === a[0] ? b[1] : lerp(a[1], b[1], (value - a[0]) / (b[0] - a[0])); }
    return 1;
  }

  /* How much of the too wet look: all of it, or little by little with `smooth` */
  const soakOf = (value, { wet }, states = "5") => (value === null || !(value > wet) ? 0 : states === "smooth" ? clamp((value - wet) / Math.min(6, 100 - wet)) : 1);

  /* The last watering in a list of points { t, v }, where a value holds until the next one: the moisture goes up
     by `rise` points or more within three hours. The moment is when it starts to go up. */
  function lastWatering(points, rise = 8, span = 3 * HOUR) {
    let found = null, seen = -1;
    const low = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      /* `low` keeps the lowest points of the last hours, the lowest one first */
      while (low.length && points[low[0] + 1].t < p.t - span) low.shift();
      if (low.length && p.v - points[low[0]].v >= rise) {
        const k = low[0];
        /* Still going up: the same watering */
        if (found && k < seen) { found.to = Math.max(found.to, p.v); found.end = p.t; } else found = { t: points[k + 1].t, from: points[k].v, to: p.v, end: p.t };
        seen = i;
      }
      while (low.length && points[low[low.length - 1]].v >= p.v) low.pop();
      low.push(i);
    }
    return found;
  }

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  const dayNumber = (ms, tz) => { const p = parts(ms, tz); return Math.round(Date.UTC(p.year, p.month - 1, p.day) / DAY); };
  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  /* The drawing that fits a name, in English and Italian */
  const GUESS = [
    ["pothos", /pot(h)?os\b|photos\b|scindaps|epipremn|philodendr|filodendr/], ["ivy", /\bivy\b|\bedera\b|\bhedera\b/], ["pearls", /pearls|\bperle\b|senecio/], ["hearts", /of hearts|di cuori|ceropegia/], ["spider", /spider|clorofito|chloroph|falangio/], ["tradescantia", /tradescant|wandering|\bmiseria\b/], ["petunia", /petuni|surfini/], ["fuchsia", /fuchsi|fucsi/],
    ["ponytail", /ponytail|beaucarnea|nolina|mangiafumo/], ["dracaena", /drac(a)?ena/], ["weeping", /weeping|benjamin|piangente/], ["bleeding", /bleeding|dicentra|cuor di maria/],
    ["monstera", /monstera/], ["fern", /fern\b|ferns\b|felc[ei]/], ["snake", /snake|sansev|suocera/], ["tomato", /tomato|pomodor|pepper|peperon|chil[il]/], ["cactus", /cact|succulent|grass[ae]\b|aloe/],
    ["tulip", /tulip/], ["daisy", /dais|margherit|c[h]?amom/], ["sunflower", /sunflower|girasol/], ["lavender", /lavend|lavand/], ["orchid", /orchid/], ["rose", /\bros(e|es|a|aio|ai)\b/],
    ["herb", /basil|\bmint\b|\bmenta\b|parsley|prezzemol|herb|\berb[ae]\b|oregan|thyme|\btimo\b|\bsage\b|salvia|rosemary|rosmarin|coriand/], ["bonsai", /bonsai|\btree\b|alber|olive\b|uliv|oliv[oi]\b|lemon|limon/],
  ];
  const guess = (name) => (GUESS.find(([, test]) => test.test(String(name).toLowerCase())) || ["leafy"])[0];
  /* "Basil Soil Moisture" becomes "Basil" */
  const NOISE = new Set(["soil", "moisture", "humidity", "sensor", "level", "umidità", "umidita", "terreno", "terra", "suolo", "sensore", "del", "della", "of", "the"]);
  function shortName(name) { const left = String(name).split(/[\s_]+/).filter((w) => !NOISE.has(w.toLowerCase())).join(" "); return /\p{L}{2}|\d/u.test(left) ? left : String(name); }

  /* Soil moisture sensors: by class, or by name when they measure in percent */
  function isSoil(s) {
    const a = s.attributes || {}, t = `${s.entity_id} ${a.friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
    if (!s.entity_id.startsWith("sensor.") || /battery|signal|batteria/.test(`${a.device_class} ${t}`)) return false;
    return a.device_class === "moisture" || (a.unit_of_measurement === "%" && /\bsoil|\bterreno|\bsuolo|soilmoisture/.test(t));
  }
  const findSensors = (hass) => Object.values((hass && hass.states) || {}).filter(isSoil).map((s) => s.entity_id);

  /* `plants` can hold sensors alone, or a list of options for each */
  function plantsOf(config) {
    const list = config.plants === undefined || config.plants === null ? [] : config.plants;
    if (!Array.isArray(list)) throw new Error("plants: use a list, one line for each plant");
    if (list.length > MAX) throw new Error(`plants: ${list.length} are too many for one card, the maximum is ${MAX}. Add another card for the others`);
    return list.map((p) => (typeof p === "string" ? { entity: p } : { ...p }));
  }

  /* Banner color: by urgency, always red, or any color */
  const ALERTS = { dry: ["#f4c430", "#3d2c00"], urgent: ["#cf3a3a", "#ffffff"] };
  function wetColors(c) { const bg = toHexColor(COLORS[c.alert_wet_color] || c.alert_wet_color || COLORS.blue, "#2f74b5"); return { bg, ink: inkOn(bg) }; }
  function alertColors(c, urgent) {
    if (!c.alert_color || c.alert_color === "level") { const [bg, ink] = ALERTS[urgent ? "urgent" : "dry"]; return { bg, ink }; }
    const bg = c.alert_color === "red" ? "#cf3a3a" : toHexColor(COLORS[c.alert_color] || c.alert_color);
    return { bg, ink: inkOn(bg) };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Every plant is a set of stems and leaves that follow one   */
  /* number, its health: 1 stands up and blooms, 0 hangs and turns brown */
  /* A second one, `soak`, is for too much water: limp and yellow leaves */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180;
  /* Angles are in degrees from straight up, to the right. `u` runs along the angle, `v` to its right. */
  const from = (x, y, a, u, v = 0) => { const s = Math.sin(a * RAD), c = Math.cos(a * RAD); return [x + u * s + v * c, y - u * c + v * s]; };
  const xy = (p) => `${n1(p[0])} ${n1(p[1])}`;
  /* A soft line through points */
  function soft(pts, start = "M") {
    let d = `${start}${xy(pts[0])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
      d += `C${xy([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${xy([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${xy(c)}`;
    }
    return d;
  }
  const ramp = (stops, k) => { let i = 1; while (i < stops.length - 1 && k > stops[i][0]) i++; const [a, b] = [stops[i - 1], stops[i]]; return mix(a[1], b[1], clamp((k - a[0]) / (b[0] - a[0]))); };

  const BROWN = "#8b6239", STRAW = "#cba441", LIME = "#a9b53f", DEEP = "#0b4038", SUN = "#d9ee82";

  /* Any angle as -180 to 180 */
  const turned = (a) => ((((a + 180) % 360) + 360) % 360) - 180;

  class Sketch {
    /* `drop` is the room under the rim of the pot, for the plants that hang */
    constructor(health, { seed = 1, color, soak = 0, drop = 60, floor = () => -2 } = {}) {
      this.drop = drop;
      const h = (this.h = clamp(health)), k = (this.soak = clamp(soak));
      this.d = Math.max(Math.pow(1 - h, 1.65), 0.44 * k); this.greens = 0; this.size = lerp(0.88, 1.03, h); this.plump = lerp(0.52, 1, Math.pow(h, 0.75)); this.bloom = clamp((h - 0.08) / 0.85) * (1 - 0.5 * k);
      this.seed = seed; this.color = color; this.floor = floor; this.out = ""; this.top = -20; this.lost = 0;
    }
    see(p, r = 0) { if (p[1] - r < this.top) this.top = p[1] - r; }
    fill(d, color, more = "") { this.out += `<path d="${d}" fill="${color}"${more}/>`; }
    line(d, color, w, more = "") { this.out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n1(w)}" stroke-linecap="round" stroke-linejoin="round"${more}/>`; }
    dot(p, r, color) { this.out += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(r)}" fill="${color}"/>`; }

    /* Greens turn to lime, straw and brown. `tone` makes a leaf darker (below 0) or lighter (above 0). */
    green(base, tone = 0) {
      let c = ramp([[0, BROWN], [0.25, mix(STRAW, base, 0.1)], [0.5, mix(LIME, base, 0.42)], [0.75, mix(base, LIME, 0.14)], [1, base]], this.h);
      /* Too much water: some leaves are pale, some already yellow */
      if (this.soak) c = mix(c, hash(this.greens++ * 1.9 + this.seed) > 0.55 ? "#e3cf58" : "#a9c27a", this.soak * (0.52 + 0.3 * hash(this.greens + this.seed * 3)));
      return tone < 0 ? mix(c, this.h < 0.3 ? "#4a2f1c" : DEEP, -tone) : mix(c, this.h < 0.3 ? "#d9b77c" : SUN, tone);
    }
    /* Petals and fruits keep their color longer, then fade */
    petal(base, tone = 0) {
      const c = mix(ramp([[0, "#8a6547"], [0.25, mix(base, "#b0885a", 0.55)], [0.55, mix(base, "#d8c39a", 0.16)], [0.8, base], [1, base]], this.h), "#c9b99a", 0.42 * this.soak);
      return tone < 0 ? mix(c, "#3d1230", -tone) : mix(c, "#ffffff", tone);
    }
    /* Leaves that are gone when the plant is almost gone */
    keep(i) { const on = this.h > 0.3 || hash(i * 3.7 + this.seed) > (0.3 - this.h) * 1.25; if (!on) this.lost++; return on; }

    /* A stem as a list of points. The drier, the more its end turns to the ground. */
    stem({ x = 0, y = 0, a = 0, len, bend = 0, limp = 1, side, n = 12, lift = 0 }) {
      const end = a + bend, s = side || (a + bend * 0.5 < 0 ? -1 : 1), step = (len * this.size) / n, pts = [];
      let p = [x, y];
      for (let i = 0; i <= n; i++) {
        const q = i / n, ang = a + bend * q + (s * 168 - end) * this.d * limp * Math.pow(q, 1.25);
        pts.push([p[0], p[1], ang, q]);
        const next = from(p[0], p[1], ang, step), low = this.floor(next[0]) - lift * Math.min(1, q * 2);
        p = [next[0], Math.min(next[1], Math.max(low, y))];
      }
      this.see(pts[n]);
      pts.forEach((q) => this.see(q));
      return pts;
    }
    /* An arm that climbs over the rim and hangs. `to` is where it falls, `up` how high it rises first, `len` its part of the way to the ground.
       The drier, the shorter, and the closer to the pot. */
    vine({ x = 0, y: y0 = 0, to, side = to, up = 12, len = 0.8, i = 0, wave = 2, n = 0 }) {
      const h = this.h, s = side < 0 ? -1 : 1, k = 1 - this.d, ph = i * 2.1 + this.seed * 1.3, X = x + (to - x) * lerp(0.8, 1, k), U = up * lerp(0.3, 1, k), end = y0 + Math.max(4, len * (this.drop - y0) * lerp(0.56, 1, Math.sqrt(h))), way = [];
      for (let j = 0; j <= 14; j++) { const t = j / 14, u = 1 - t, b = (p, q, r, v) => u * u * u * p + 3 * u * u * t * q + 3 * u * t * t * r + t * t * t * v; way.push([b(x, lerp(x, X, 0.3), X, X), b(y0, y0 - U * 1.35, y0 - U * 1.3, y0 + 3)]); }
      for (let y = 6; y0 + y <= end; y += 3) way.push([X + s * 2.2 * (y / 60) + wave * Math.sin(y / 13 + ph) * clamp(y / 26), y0 + y]);
      /* On the ground it goes on sideways */
      let over = 0; for (const p of way) if (p[1] > this.drop) { over += p[1] - this.drop; p[1] = this.drop; p[0] += s * Math.min(26, over * 0.5); }
      const far = [0]; for (let j = 1; j < way.length; j++) far.push(far[j - 1] + Math.hypot(way[j][0] - way[j - 1][0], way[j][1] - way[j - 1][1]));
      const all = far[far.length - 1], N = n || Math.max(8, Math.round(all / 6)), pts = [];
      for (let j = 0, m = 0; j <= N; j++) { const f = (all * j) / N; while (m < far.length - 2 && far[m + 1] < f) m++; const q = clamp((f - far[m]) / (far[m + 1] - far[m] || 1)); pts.push([lerp(way[m][0], way[m + 1][0], q), lerp(way[m][1], way[m + 1][1], q), 0, j / N]); }
      let last = s * 40; pts.forEach((p, j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(N, j + 1)]; let ang = Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD; while (ang - last > 180) ang -= 360; while (ang - last < -180) ang += 360; p[2] = last = ang; this.see(p); });
      return pts;
    }
    long(pts) { let l = 0; for (let j = 1; j < pts.length; j++) l += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); return l; }
    on(pts, q) { const i = clamp(q) * (pts.length - 1), a = Math.min(pts.length - 2, Math.floor(i)), k = i - a, A = pts[a], B = pts[a + 1]; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; }
    /* A long shape along a stem, `w(q)` wide */
    ribbon(pts, w) {
      const L = pts.map((p) => from(p[0], p[1], p[2], 0, -w(p[3]) / 2)), R = pts.map((p) => from(p[0], p[1], p[2], 0, w(p[3]) / 2)).reverse();
      return `${soft(L)}${soft(R, "L")}Z`;
    }
    /* Turns to the ground by `k`. A leaf that would go through the ground lies down on it. */
    hang(p, a, k, len) {
      const s = a < 0 ? -1 : 1;
      a += (s * 172 - a) * clamp(k);
      for (let i = 0; i < 30 && Math.abs(a) > 62; i++) { const t = from(p[0], p[1], a, len); if (t[1] <= this.floor(t[0]) + 1.5) break; a -= s * 5; }
      return a;
    }

    /* One leaf: a flat shape with a darker half */
    leaf(p, a, len, w, { c = "#2f9b57", tone = 0, rib = 0, limp = 0.78, shape = "oval", stripe, lost } = {}) {
      if (lost !== undefined && !this.keep(lost)) return;
      w *= this.plump / 2; len *= lerp(0.86, 1, this.h); a = this.hang(p, a, this.d * limp, len);
      const s = a < 0 ? -1 : 1, curl = s * (0.06 + this.d * 0.3), P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w + u * u * curl * len * 0.5));
      const half = { oval: (k) => `C${P(0.1, 1.05 * k)} ${P(0.55, 1.3 * k)} ${P(1, 0)}`, round: (k) => `C${P(0.02, 1.3 * k)} ${P(0.86, 1.4 * k)} ${P(1, 0)}`, heart: (k) => `C${P(-0.2, 0.7 * k)} ${P(-0.12, 1.5 * k)} ${P(0.3, 1.1 * k)}C${P(0.6, 0.9 * k)} ${P(0.84, 0.32 * k)} ${P(1, 0)}` }[shape];
      const col = this.green(c, tone), back = `Q${P(0.5, 0)} ${P(0, 0)}`;
      this.see(from(p[0], p[1], a, len));
      this.fill(`M${P(0, 0)}${half(-s)}${back}Z`, col);
      this.fill(`M${P(0, 0)}${half(s)}${back}Z`, mix(col, this.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
      if (rib) this.line(`M${P(0, 0)}Q${P(0.5, 0)} ${P(0.86, 0)}`, stripe || mix(col, SUN, 0.45), rib);
    }
    /* Dry leaves on the ground */
    fallen(c = BROWN, wide = 30) {
      for (let i = 0; i < Math.min(4, Math.ceil(this.lost * 0.7)); i++) {
        const x = (hash(i * 5.1 + this.seed) - 0.5) * 2 * wide, s = i % 2 ? 1 : -1, y = this.floor(x) + 1.4;
        this.fill(`M${xy([x - 5.5 * s, y])}Q${xy([x - 1 * s, y - 4.6])} ${xy([x + 5.5 * s, y - 0.6])}Q${xy([x, y + 1.2])} ${xy([x - 5.5 * s, y])}Z`, mix(c, i % 2 ? "#4a2f1c" : "#d9b77c", 0.22));
      }
    }
    /* A flower seen from the front, at the end of a stem. It turns to the ground with the stem. */
    head(p, r, draw) {
      const tilt = clamp(Math.abs(p[2]) / 150), keep = this.out;
      this.out = ""; draw(r * lerp(0.72, 1, this.h));
      const inner = this.out;
      this.out = `${keep}<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(p[2])}) scale(1 ${n1(lerp(1, 0.62, tilt) * 10) / 10})">${inner}</g>`;
      this.see(p, r);
    }
    /* A ring of petals around 0,0. Dry flowers lose some, the others close. */
    ring(n, r, w, color, { turn = 0, point = 1, gone = 0 } = {}) {
      let d = "";
      for (let i = 0; i < n; i++) {
        if (this.h < 0.45 && hash(i * 2.3 + this.seed + n) < gone * (0.45 - this.h) * 2) continue;
        const a = turn + (i * 360) / n, long = r * (this.h < 0.45 ? lerp(0.72, 1, hash(i + 5)) : 1), P = (u, v) => xy(from(0, 0, a, u * long, v * w * 0.5 * lerp(0.6, 1, this.h)));
        d += `M${P(0.12, 0)}C${P(0.3, -1)} ${P(point ? 0.78 : 1, -1.15)} ${P(1, 0)}C${P(point ? 0.78 : 1, 1.15)} ${P(0.3, 1)} ${P(0.12, 0)}Z`;
      }
      this.fill(d, color);
    }
  }

  /* Back to front, as [angle, length, bend, tone] */
  const KINDS = {
    /* ---- Plants ---- */
    leafy: {
      type: "plant",
      draw(g) {
        const c = "#2a9a5b";
        for (const [a, len, bend, tone] of [[-17, 60, -12, -0.22], [19, 55, 14, -0.22], [1, 84, 4, 0]]) {
          const pts = g.stem({ a, len, bend, limp: 0.72, side: a < 0 ? -1 : 1 }), n = Math.round(len / 11);
          g.line(soft(pts), g.green("#4b8a43", -0.15), 3);
          for (let i = 0; i < n; i++) { const q = lerp(0.24, 0.93, i / (n - 1)), p = g.on(pts, q), s = (i + (a > 0)) % 2 ? 1 : -1; g.leaf(p, p[2] * 0.5 + s * lerp(74, 40, q), lerp(31, 23, q), 17, { c, tone: tone + (i % 3 === 0 ? 0.07 : 0), rib: tone ? 0 : 0.9, lost: i + len }); }
          g.leaf(pts[12], pts[12][2], 24, 13, { c, tone: tone + 0.24 * g.h, rib: tone ? 0 : 0.9 });
        }
      },
    },
    monstera: {
      type: "plant",
      draw(g) {
        const c = "#17855a", split = (p, a, size, tone, lost) => {
          if (!g.keep(lost)) return;
          const len = size * lerp(0.86, 1, g.h), w = size * 0.55 * lerp(0.6, 1, g.plump);
          a = g.hang(p, a, g.d * 0.8, len);
          const s = a < 0 ? -1 : 1, curl = s * (0.04 + g.d * 0.22), P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w + u * u * curl * len));
          /* A wide heart with narrow cuts that point to its middle */
          const side = (k) => `C${P(-0.2, 0.1 * k)} ${P(-0.3, 0.86 * k)} ${P(-0.02, 1 * k)}Q${P(0.08, 1.05 * k)} ${P(0.19, 1.02 * k)}Q${P(0.1, 0.66 * k)} ${P(0.09, 0.36 * k)}Q${P(0.17, 0.72 * k)} ${P(0.3, 0.98 * k)}Q${P(0.38, 0.95 * k)} ${P(0.46, 0.87 * k)}Q${P(0.33, 0.58 * k)} ${P(0.29, 0.3 * k)}Q${P(0.41, 0.6 * k)} ${P(0.56, 0.78 * k)}Q${P(0.64, 0.7 * k)} ${P(0.7, 0.6 * k)}Q${P(0.55, 0.42 * k)} ${P(0.5, 0.24 * k)}Q${P(0.64, 0.42 * k)} ${P(0.78, 0.48 * k)}Q${P(0.94, 0.24 * k)} ${P(1, 0)}`;
          const col = g.green(c, tone), end = `Q${P(0.5, 0)} ${P(0, 0)}Z`;
          g.fill(`M${P(0, 0)}${side(-s)}${end}`, col); g.fill(`M${P(0, 0)}${side(s)}${end}`, mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
          g.line(`M${P(0, 0)}Q${P(0.5, 0)} ${P(0.86, 0)}`, mix(col, SUN, 0.4), 1.1);
          g.see(from(p[0], p[1], a, len));
        };
        [[-24, 58, -16, 31, -0.26, -44], [23, 60, 14, 31, -0.26, 46], [-3, 66, 5, 36, -0.06, 12], [-38, 30, -26, 29, 0.02, -72], [38, 32, 24, 30, 0.02, 74], [-12, 38, -6, 27, 0.12, -26]].forEach(([a, len, bend, size, tone, turn], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.78 });
          g.line(soft(pts), g.green("#3f8f4f", -0.1), 2.4); split(pts[12], g.h > 0.5 ? turn : lerp(pts[12][2], turn, g.h * 2), size, tone, i + 2);
        });
      },
    },
    fern: {
      type: "plant",
      draw(g) {
        const c = "#46a34a";
        [[-20, 66, -62, -0.24], [19, 68, 60, -0.24], [-7, 78, -30, -0.12], [8, 76, 36, -0.12], [-38, 54, -66, 0], [38, 56, 64, 0], [-1, 78, 12, 0.05], [-54, 36, -50, 0.12], [52, 38, 52, 0.12]].forEach(([a, len, bend, tone], i) => {
          if (i > 3 && !g.keep(i * 1.9)) return;
          const pts = g.stem({ a, len, bend, limp: 0.8, n: 16 }), col = g.green(c, tone), n = 13;
          let d = "";
          for (let k = 0; k < n; k++) {
            const q = lerp(0.16, 0.97, k / (n - 1)), p = g.on(pts, q), long = 13.5 * Math.sin(Math.PI * clamp(lerp(0.2, 0.95, q))) * lerp(0.62, 1, g.h), wide = 2.5 * g.plump;
            for (const s of [-1, 1]) { const b = p[2] + s * lerp(64, 38, q), P = (u, v) => xy(from(p[0], p[1], b, u, v)); d += `M${P(0, 0)}Q${P(long * 0.45, -wide)} ${P(long, 0)}Q${P(long * 0.45, wide)} ${P(0, 0)}Z`; }
          }
          g.fill(d, col); g.line(soft(pts), mix(col, DEEP, 0.2), 1.5);
        });
      },
    },
    snake: {
      type: "plant",
      draw(g) {
        const c = "#1f8060";
        [[-7, 80, -3, 11, -0.24, -7], [8, 88, 3, 11, -0.2, 7], [0, 97, 2, 12, 0, 0], [-15, 60, -9, 11, 0.02, -12], [14, 66, 8, 11, 0.02, 12], [-5, 44, -8, 10, 0.12, -5], [9, 34, 10, 9.5, 0.14, 6]].forEach(([a, len, bend, w, tone, x], i) => {
          const pts = g.stem({ x, a, len, bend, limp: 0.56 + 0.12 * (i % 3), side: a < 0 || (!a && g.seed % 2) ? -1 : 1 }), shape = (k) => (q) => k * lerp(0.62, 1, g.plump) * w * (q < 0.55 ? lerp(0.62, 1, ease(q / 0.55)) : Math.pow(1 - ease((q - 0.55) / 0.45), 0.75)), col = g.green(c, tone);
          g.fill(g.ribbon(pts, shape(1)), g.green("#c9cf6a", tone * 0.6)); g.fill(g.ribbon(pts, shape(0.62)), col);
          let d = "";
          for (let k = 1; k < 7; k++) { const q = k / 8.2, p = g.on(pts, q), r = shape(0.5)(q) / 2; d += `M${xy(from(p[0], p[1], p[2], -1.4, -r))}Q${xy(from(p[0], p[1], p[2], 2.6, 0))} ${xy(from(p[0], p[1], p[2], -1.4, r))}`; }
          g.line(d, mix(col, SUN, 0.28), 1.5);
        });
      },
    },
    herb: {
      type: "plant",
      draw(g) {
        const c = "#3aa84c";
        [[-27, 56, -10, -0.24, -1], [26, 58, 10, -0.24, 1], [-9, 74, -4, -0.06, -1], [13, 68, 6, -0.06, 1], [-46, 34, -18, 0.04, -1], [46, 32, 18, 0.04, 1]].forEach(([a, len, bend, tone, side], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.84, side }), n = Math.max(2, Math.round(len / 21));
          g.line(soft(pts), g.green("#6a9a4a", -0.1), 2.2);
          for (let k = 0; k < n; k++) { const q = lerp(0.4, 0.8, k / (n - 1)), p = g.on(pts, q); for (const s of [-1, 1]) g.leaf(p, p[2] + s * lerp(78, 60, q), lerp(20, 17, q), 14, { c, tone: tone + (k % 2 ? 0.06 : 0), rib: i > 1 ? 0.7 : 0, lost: i * 7 + k * 2 + s }); }
          const p = pts[12];
          for (const s of [-42, 42, 0]) g.leaf(p, p[2] + s, s ? 14 : 15, 10.5, { c, tone: tone + (s ? 0.1 : 0.26) * g.h, rib: i > 1 && !s ? 0.7 : 0 });
        });
      },
    },
    tomato: {
      type: "plant", color: "#e2412f",
      draw(g) {
        const c = "#3a9a4c";
        g.line("M7 0L4 -100", "#c9a36a", 2.6); g.see([4, -101]);
        const pts = g.stem({ x: -2, a: 2, len: 90, bend: 3, limp: 0.36, side: -1 });
        g.line(soft(pts), g.green("#5b9a4a"), 3.2);
        const spray = (q, s, len, tone, i) => {
          const p = g.on(pts, q), b = g.stem({ x: p[0], y: p[1], a: s * 58, len, bend: s * 22, limp: 0.85, side: s, n: 6 });
          if (!g.keep(i)) return;
          g.line(soft(b), g.green("#5b9a4a"), 1.8);
          for (const [k, t] of [[0.45, -1], [0.45, 1], [0.78, -1], [0.78, 1], [1, 0]]) { const w = g.on(b, k); g.leaf(w, w[2] + t * 52, k === 1 ? 17 : 13, 9.5, { c, tone: tone + (k === 1 ? 0.08 : 0) }); }
        };
        spray(0.9, -1, 20, -0.16, 1); spray(0.98, 1, 18, 0.12, 2); spray(0.72, 1, 25, -0.1, 3); spray(0.56, -1, 27, 0.02, 4); spray(0.38, 1, 25, 0.04, 5); spray(0.24, -1, 22, 0.08, 6);
        const ripe = (i) => ramp([[0, "#7d5a34"], [0.3, "#b98a3e"], [0.5, mix("#d9a53a", g.color, 0.35)], [0.74, i % 3 ? g.color : mix(g.color, "#f0a03a", 0.55)], [1, g.color]], g.h);
        [[0.8, -1, 7.2], [0.64, 1, 7.6], [0.45, -1, 8], [0.3, 1, 7.4], [0.6, 1, 6]].forEach(([q, s, r], i) => {
          if (i > 2 && g.h < 0.4) return;
          const p = g.on(pts, q), z = r * lerp(0.62, 1, g.h), at = [p[0] + s * (8 + (i === 4 ? 9 : 0)), p[1] + 9 + g.d * 4];
          g.line(`M${xy(p)}Q${xy([at[0], p[1]])} ${xy([at[0], at[1] - z])}`, g.green("#5b9a4a"), 1.4);
          g.dot(at, z, ripe(i)); g.fill(`M${xy([at[0] + z * 0.35, at[1] - z * 0.93])}A${n1(z)} ${n1(z)} 0 0 1 ${xy([at[0] - z * 0.5, at[1] + z * 0.86])}A${n1(z * 1.5)} ${n1(z * 1.5)} 0 0 0 ${xy([at[0] + z * 0.35, at[1] - z * 0.93])}Z`, mix(ripe(i), "#5a1010", 0.2));
          g.line(`M${xy([at[0] - z * 0.55, at[1] - z * 0.82])}L${xy([at[0], at[1] - z * 0.7])}L${xy([at[0] + z * 0.55, at[1] - z * 0.82])}`, g.green("#2f7f3f"), 1.7);
        });
      },
    },
    cactus: {
      type: "plant", color: "#f2679f",
      draw(g) {
        const c = "#2f9468", w = lerp(17, 27, g.h), col = g.green(c), dark = mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26), pale = mix(col, SUN, 0.35);
        const arm = (y, s, out, up) => {
          const r = w * 0.56, drop = g.d * up * 1.25, x = s * (w * 0.5 + out), Y = y - (up - drop);
          const d = `M0 ${n1(y)}H${n1(x - s * 5)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y - 5 * (g.d > 0.8 ? -1 : 1))}V${n1(Y)}`;
          g.line(d, s > 0 ? dark : col, r); if (s < 0) g.line(`M${n1(x)} ${n1(y - 3)}V${n1(Y)}`, pale, 1.2);
          g.see([x, Y], r / 2);
          return [x, Y - r / 2];
        };
        const A = arm(-36, 1, 9, 25), B = arm(-28, -1, 8, 24);
        const pts = g.stem({ a: 0, len: 76, bend: 1, limp: 0.16, side: 1 }), D = soft(pts), top = pts[12];
        g.out += `<path d="${D}" fill="none" stroke="${col}" stroke-width="${n1(w)}"/>`; g.dot(top, w / 2, col);
        /* The darker side, then the ribs */
        g.fill(g.ribbon(pts.map((p) => { const q = from(p[0], p[1], p[2], 0, w * 0.31); return [q[0], q[1], p[2], p[3]]; }), (q) => w * 0.38 * (q > 0.97 ? 0.82 : 1)), dark);
        const cap = from(top[0], top[1], top[2], w * 0.33, w * 0.18); g.fill(`M${xy(from(top[0], top[1], top[2], 0, w * 0.12))}Q${xy(from(top[0], top[1], top[2], w * 0.36, w * 0.12))} ${xy(cap)}Q${xy(from(top[0], top[1], top[2], w * 0.26, w * 0.46))} ${xy(from(top[0], top[1], top[2], 0, w * 0.5))}Z`, dark);
        for (const v of [-0.27, 0]) g.line(soft(pts.slice(1).map((p) => from(p[0], p[1], p[2], 0, w * v))), v ? pale : mix(col, DEEP, 0.12), 1.2);
        let s = "";
        for (let i = 0; i < 9; i++) { const p = g.on(pts, 0.1 + i * 0.1), v = [-0.27, 0.02, 0.3][i % 3] * w, q = from(p[0], p[1], p[2], 0, v); s += `M${xy([q[0] - 1.7, q[1] - 1.5])}L${xy(q)}L${xy([q[0] + 1.7, q[1] - 1.5])}`; }
        g.line(s, "#fff6d8", 0.9, ' opacity=".85"');
        g.see(top, w / 2);
        if (g.h > 0.6) {
          const k = clamp((g.h - 0.6) / 0.4), flower = (p, r) => { g.head([p[0], p[1], 0], r, (z) => { g.ring(9, z, z * 0.62, g.petal(g.color, -0.12)); g.ring(9, z * 0.72, z * 0.5, g.petal(g.color, 0.18), { turn: 20 }); g.dot([0, 0], z * 0.26, "#ffd95e"); }); };
          flower([top[0], top[1] - w / 2 - 1], 6 + 4 * k); if (k > 0.6) { flower([A[0], A[1] + 1], 5.5); flower([B[0], B[1] + 1], 5); }
        }
      },
    },
    bonsai: {
      type: "plant",
      draw(g) {
        const c = "#2b8a55", bark = mix("#7a5236", "#94704a", 1 - g.h), T = [[-3, 1, 4], [2, -14, 26], [9, -28, -8], [5, -42, -38], [-6, -53, -14], [-5, -66, 22]].map((p, i, l) => [...p, i / (l.length - 1)]);
        const sag = g.d * 9, twig = (a, b, w) => g.line(`M${xy(a)}Q${xy([(a[0] + b[0]) / 2, a[1] - 3])} ${xy(b)}`, bark, w);
        const pad = (x, y, w, tone, i) => {
          const col = g.green(c, tone), dark = mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26), k = lerp(0.6, 1, g.h), W = (w / 2) * lerp(0.74, 1, g.h), H = w * 0.36 * k, n = 5;
          y += sag;
          /* A flat cloud: bumps above, an almost straight line below */
          const B = [[-0.78, 0.5], [-0.36, 0.95], [0.12, 1.12], [0.55, 0.82], [0.86, 0.42]].map(([u, v]) => [x + u * W, y - v * H]);
          let d = `M${xy([x - W, y])}C${xy([x - W * 1.12, y - H * 0.5])} ${xy([B[0][0] - W * 0.12, B[0][1] - H * 0.2])} ${xy(B[0])}`;
          for (let b = 1; b < 5; b++) { const [p, q] = [B[b - 1], B[b]], e = Math.min(p[1], q[1]) - H * 0.42; d += `C${xy([p[0] + W * 0.02, e])} ${xy([q[0] - W * 0.04, e])} ${xy(q)}`; }
          d += `C${xy([x + W * 1.08, y - H * 0.5])} ${xy([x + W * 1.08, y - H * 0.1])} ${xy([x + W, y])}`;
          const base = `Q${xy([x, y + 5])} ${xy([x - W, y])}Z`;
          if (g.h < 0.32) {
            /* Bare twigs with the last leaves */
            const m = Math.round(w / 6); let t = "";
            for (let q = 0; q < m; q++) { const X = x - W + ((q + 0.5) * 2 * W) / m, Y = y - H * (0.5 + hash(q + i * 9) * 0.9); t += `M${xy([x, y + 2])}Q${xy([(x + X) / 2, y - 1])} ${xy([X, Y])}`; }
            g.line(t, bark, 1.1);
            for (let q = 0; q < m * 2.4 * (0.45 + g.h * 1.8); q++) { const X = x - W + hash(q * 1.7 + i * 5) * 2 * W, Y = y - hash(q * 2.9 + i) * H * 1.35; g.dot([X, Y], 2 + hash(q) * 1.6, mix(col, "#4a2f1c", hash(q + 3) * 0.4)); }
            g.lost++;
          } else {
            g.fill(`${d}${base}`, col); g.fill(`M${xy([x - W, y])}C${xy([x - W * 0.55, y - H * 0.5])} ${xy([x - W * 0.2, y - H * 0.1])} ${xy([x + W * 0.1, y - H * 0.42])}S${xy([x + W * 0.6, y - H * 0.2])} ${xy([x + W * 0.97, y - H * 0.42])}Q${xy([x + W * 1.05, y - H * 0.15])} ${xy([x + W, y])}${base}`, dark);
          }
          g.see([x, y - H * 1.55]);
        };
        twig([7, -34], [26, -44 + sag], 3); twig([2, -46], [-26, -56 + sag], 2.8);
        g.fill(g.ribbon(T, (q) => lerp(13, 3.5, Math.pow(q, 0.7))), bark);
        g.fill(g.ribbon(T.map((p) => { const q = from(p[0], p[1], p[2], 0, lerp(3.4, 0.9, p[3])); return [q[0], q[1], p[2], p[3]]; }), (q) => lerp(6, 1.6, q)), mix(bark, "#3a2418", 0.32));
        g.fill("M-17 1Q-9 -1 -7 -9L-2 -9L-2 1Z", bark); g.fill("M2 1L4 -8Q6 -1 14 1Z", mix(bark, "#3a2418", 0.32));
        pad(28, -43, 38, -0.04, 1); pad(-26, -55, 42, 0.02, 2); pad(1, -70, 48, 0.1, 3);
      },
    },
    /* ---- Hanging plants: long arms over the rim of the pot ---- */
    pothos: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#3a9d52";
        [[-10, -34, 15, 0.7, -0.2], [11, 35, 16, 0.8, -0.2], [-6, -39, 21, 0.96, 0], [7, 40, 20, 0.62, 0.02], [-3, -23, 11, 0.26, 0.08], [5, 21, 11, 0.4, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i }), long = g.long(pts), n = Math.max(3, Math.round(long / 12.5));
          g.line(soft(pts), g.green("#5f9a48", tone - 0.06), 2);
          for (let k = 0; k < n; k++) { const q = lerp(0.2, 0.95, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 50), lerp(19, 13, q), lerp(18, 13, q), { c, tone: tone + (k % 3 ? 0 : 0.1), rib: i > 1 ? 1.1 : 0, shape: "heart", limp: 0.4, lost: i * 11 + k }); }
          const p = pts[pts.length - 1]; g.leaf(p, turned(p[2]), 11, 9, { c, tone: tone + 0.3 * g.h, shape: "heart", limp: 0 });
        });
        [[-70, 21, -0.14], [68, 22, -0.14], [-40, 23, 0], [38, 22, 0.02], [-6, 25, 0.12]].forEach(([a, len, tone], i) => g.leaf([a * 0.12, -2], a, len, 19, { c, tone, rib: 1.1, shape: "heart", limp: 0.62, lost: 90 + i }));
      },
    },
    ivy: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#1f7a4d", star = (p, a, size, tone, lost) => {
          if (!g.keep(lost)) return;
          const len = size * lerp(0.8, 1, g.h), w = len * lerp(0.6, 1, g.plump);
          a = g.hang(p, turned(a), g.d * 0.4, len);
          /* Five points, two on each side and the tip */
          const P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w)), side = (k) => `Q${P(-0.24, 0.2 * k)} ${P(-0.16, 0.56 * k)}Q${P(0.06, 0.52 * k)} ${P(0.17, 0.36 * k)}Q${P(0.3, 0.62 * k)} ${P(0.52, 0.64 * k)}Q${P(0.52, 0.36 * k)} ${P(0.58, 0.24 * k)}Q${P(0.8, 0.16 * k)} ${P(1, 0)}`;
          const s = a < 0 ? -1 : 1, col = g.green(c, tone), all = `M${P(0, 0)}${side(1)}L${P(0, 0)}${side(-1)}Z`;
          g.line(all, g.green("#dbe3a6", tone < 0 ? tone : 0), 1.7); g.fill(all, col); g.fill(`M${P(0, 0)}${side(s)}Z`, mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
          g.line(`M${P(0.02, 0)}L${P(0.8, 0)}M${P(0.05, 0)}L${P(0.4, 0.46)}M${P(0.05, 0)}L${P(0.4, -0.46)}`, mix(col, SUN, 0.4), 0.7);
          g.see(from(p[0], p[1], a, len));
        };
        [[-11, -31, 12, 0.78, -0.2], [11, 33, 13, 0.9, -0.2], [-7, -39, 18, 0.94, 0], [8, 40, 18, 0.7, 0], [-3, -23, 10, 0.5, 0.06], [2, 6, 8, 0.24, 0.12], [6, 21, 10, 0.42, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2.6 }), n = Math.max(3, Math.round(g.long(pts) / 9.5));
          g.line(soft(pts), g.green("#6a7f4a", tone - 0.1), 1.5);
          for (let k = 0; k < n; k++) { const q = lerp(0.14, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1, last = k === n - 1; star(p, p[2] + (last ? 0 : s * 62), lerp(13.5, 9.5, q), tone + (last ? 0.2 * g.h : k % 3 ? 0 : 0.08), i * 13 + k); }
        });
        [[-62, 15, -0.1], [60, 15, -0.1], [-26, 17, 0], [28, 16, 0.05], [2, 17, 0.12]].forEach(([a, len, tone], i) => star([a * 0.16, -1], a, len, tone, 120 + i));
      },
    },
    pearls: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#5cab62", beads = (list, tone) => {
          const col = g.green(c, tone), all = (dx, dy, k) => list.map(([x, y, r]) => { const R = n1(r * k); return `M${n1(x + dx * r - R)} ${n1(y + dy * r)}a${R} ${R} 0 1 0 ${n1(R * 2)} 0a${R} ${R} 0 1 0 ${n1(-R * 2)} 0Z`; }).join("");
          g.fill(all(0, 0, 1), mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26)); g.fill(all(-0.16, -0.16, 0.8), col); g.fill(all(-0.34, -0.36, 0.24), mix(col, "#f4ffd8", 0.62));
        };
        [[-12, -27, 9, 0.62, -0.2], [12, 28, 9, 0.74, -0.2], [-9, -33, 12, 0.96, -0.08], [9, 34, 12, 0.88, -0.08], [-7, -39, 15, 0.72, 0.04], [7, 40, 15, 0.6, 0.04], [-4, -19, 8, 0.44, 0], [4, 14, 8, 0.6, 0], [-1, -8, 7, 0.68, 0.06], [2, 4, 7, 0.34, 0.1], [6, 23, 9, 0.4, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.1 }), n = Math.max(3, Math.round(g.long(pts) / 5.6)), list = [];
          g.line(soft(pts), g.green("#6f9a5c", tone - 0.1), 0.9);
          for (let k = 0; k < n; k++) { const q = lerp(0.06, 1, k / (n - 1)), p = g.on(pts, q); if (g.keep(i * 17 + k)) list.push([p[0] + (k % 2 ? 1.3 : -1.3), p[1], lerp(3.5, 2.4, q) * lerp(0.55, 1, g.plump)]); }
          beads(list, tone);
        });
        beads(Array.from({ length: 24 }, (_, i) => { const u = (i % 8) / 7 - 0.5, row = Math.floor(i / 8); return [u * (36 - row * 9) + row, -1 - row * 3.6 * lerp(0.6, 1, g.h) - (0.25 - u * u) * 8, 3.6 * lerp(0.55, 1, g.plump)]; }), 0.05); g.see([0, -16]);
      },
    },
    hearts: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#3c7f69";
        [[-10, -30, 10, 0.84, -0.16], [10, 31, 11, 0.94, -0.16], [-7, -38, 15, 0.97, 0], [7, 39, 15, 0.78, 0], [-3, -21, 9, 0.62, 0.04], [4, 20, 9, 0.7, 0.04], [-1, -8, 8, 0.4, 0.08], [2, 8, 8, 0.54, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.8 }), n = Math.max(2, Math.round(g.long(pts) / 14));
          g.line(soft(pts), g.petal("#7d3f60", tone), 1.1);
          for (let k = 0; k < n; k++) {
            const q = lerp(0.16, 0.97, k / (n - 1)), p = g.on(pts, q), z = lerp(10.5, 7.5, q);
            for (const s of [-1, 1]) g.leaf(p, turned(p[2] + s * 54), z, z * 1.12, { c: (k + i + (s > 0)) % 5 ? c : "#a8527f", tone, rib: 0.9, shape: "heart", limp: 0.3, lost: i * 9 + k * 2 + (s > 0) });
          }
        });
        [[-66, 13], [64, 13], [-34, 14], [30, 14], [0, 15]].forEach(([a, len], i) => g.leaf([a * 0.14, 0], a, len, len * 1.1, { c, tone: i > 2 ? 0.1 : -0.06, rib: 0.9, shape: "heart", limp: 0.6, lost: 80 + i }));
      },
    },
    spider: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#4aa353", blade = (pts, w, tone) => { const shape = (k) => (q) => k * w * lerp(0.6, 1, g.plump) * Math.pow(Math.sin(Math.PI * clamp(0.22 + q * 0.78)), 0.8) + 0.3; g.fill(g.ribbon(pts, shape(1)), g.green(c, tone)); g.fill(g.ribbon(pts, shape(0.36)), g.green("#eef0bd", Math.min(0, tone))); };
        /* Young plants at the end of long arms */
        [[-5, -37, 27, 0.8, -1], [6, 38, 30, 0.66, 1], [3, 20, 20, 0.86, 1]].forEach(([x, to, up, len, s], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.4 }), p = pts[pts.length - 1];
          g.line(soft(pts), g.green("#c3bd68"), 1.5);
          for (const [b, l, t] of [[-96, 14, -0.16], [96, 14, -0.16], [-58, 18, -0.04], [58, 18, -0.04], [-24, 17, 0.08], [22, 18, 0.08]]) { if (!g.keep(i * 6 + b)) continue; const q = g.stem({ x: p[0], y: p[1], a: b, len: l, bend: b * 0.9, limp: 0.3, n: 6 }); blade(q, 4, t); }
          if (g.h > 0.6) for (const q of [0.62, 0.8]) { const f = g.on(pts, q); g.head([f[0] + s * 3, f[1], 0], 3.4, (z) => { g.ring(6, z, z * 0.6, g.petal("#ffffff")); g.dot([0, 0], z * 0.26, "#ffc62e"); }); }
        });
        [[-9, -37, 19, 0.36, -0.22], [9, 38, 20, 0.34, -0.22], [-6, -30, 25, 0.24, -0.1], [6, 31, 26, 0.22, -0.1], [-4, -39, 31, 0.14, 0], [4, 38, 33, 0.12, 0], [-7, -23, 16, 0.3, 0.04], [7, 24, 16, 0.26, 0.04], [-1, -13, 32, 0.02, 0.06], [2, 14, 35, 0, 0.1], [-2, -10, 14, 0.2, 0.12]].forEach(([x, to, up, len, tone], i) => { if (i < 8 || g.keep(60 + i)) blade(g.vine({ x, to, up, len, i, wave: 0, n: 12 }), 6.4, tone); });
      },
    },
    tradescantia: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#7a4a94", stripe = g.green("#b9d3b4");
        [[-11, -32, 13, 0.6, -0.2], [11, 33, 14, 0.76, -0.2], [-7, -39, 19, 0.86, -0.04], [8, 40, 19, 0.56, -0.04], [-4, -22, 12, 0.46, 0.04], [5, 20, 12, 0.36, 0.06], [0, -4, 9, 0.24, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2 }), n = Math.max(3, Math.round(g.long(pts) / 9));
          g.line(soft(pts), g.green("#9a6a9c", tone), 2);
          for (let k = 0; k < n; k++) { const q = lerp(0.14, 0.96, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 46), lerp(20, 14, q), lerp(12, 9.5, q), { c, tone: tone + (k % 3 ? 0 : 0.07), rib: 1.5, stripe, shape: "round", limp: 0.4, lost: i * 11 + k }); }
          const p = pts[pts.length - 1]; g.leaf(p, turned(p[2]), 14, 9, { c, tone: tone + 0.08, rib: 1.4, stripe, limp: 0 });
        });
        [[-68, 20], [66, 20], [-38, 23], [36, 23], [-4, 24]].forEach(([a, len], i) => g.leaf([a * 0.13, 0], a, len, 13, { c, tone: i * 0.03 - 0.06, rib: 1.6, stripe, limp: 0.6, lost: 90 + i }));
      },
    },
    petunia: {
      type: "flower", color: "#e85a9b", trail: true,
      draw(g) {
        const c = "#4b9d4b", flower = (p, r, tone, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.5) { g.lost++; return; }
          /* A wide trumpet: five soft petals around a pale star */
          g.head([p[0], p[1], 0], r, (z) => { const open = lerp(0.72, 1, g.bloom); z *= open; for (let i = 0; i < 5; i++) g.dot(from(0, 0, i * 72, z * 0.52), z * 0.53, g.petal(g.color, tone - (i === 1 || i === 2 ? 0.16 : 0.03))); g.ring(5, z * 0.86, z * 0.3, g.petal(g.color, 0.5)); g.dot([0, 0], z * 0.25, g.petal(g.color, -0.4)); g.dot([0, 0], z * 0.11, g.h < 0.3 ? "#a07a3a" : "#ffe27a"); });
        };
        const blooms = [];
        [[-11, -32, 13, 0.56, -0.2], [11, 33, 14, 0.72, -0.2], [-7, -40, 19, 0.82, 0], [8, 40, 19, 0.5, 0], [-4, -21, 12, 0.4, 0.05], [5, 18, 12, 0.32, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2.4 }), n = Math.max(3, Math.round(g.long(pts) / 8));
          g.line(soft(pts), g.green("#6a9a4a", tone - 0.05), 1.7);
          for (let k = 0; k < n; k++) { const q = lerp(0.12, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 58), lerp(13, 9.5, q), 8.5, { c, tone: tone + (k % 3 ? 0 : 0.1), limp: 0.4, lost: i * 11 + k }); if (k % 3 === 1) blooms.push([from(p[0], p[1], p[2], 0, s * 3), lerp(9.4, 7, q), i < 2 ? -0.12 : 0.06, i * 7 + k]); }
        });
        [[-64, 17], [62, 17], [-32, 18], [30, 18], [0, 18]].forEach(([a, len], i) => g.leaf([a * 0.15, 0], a, len, 11, { c, tone: i * 0.04 - 0.1, limp: 0.6, lost: 90 + i }));
        blooms.forEach((b) => flower(...b));
        [[-17, -11, 9], [16, -12, 9.4], [0, -17, 10], [-7, -5, 8.6], [9, -3, 8.4]].forEach(([x, y, r], i) => flower([x, y * lerp(0.4, 1, g.h)], r, i % 2 ? 0.1 : 0, 70 + i));
      },
    },
    fuchsia: {
      type: "flower", color: "#e23d6d", trail: true,
      draw(g) {
        const c = "#3f9150", bells = [], bell = (p, z, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.5) { g.lost++; return; }
          z *= lerp(0.72, 1, g.h);
          const open = lerp(0.4, 1, g.bloom), x = p[0], y = Math.min(p[1] + z * 0.5, g.drop - z * 1.8), P = (a, b) => xy([x + a * z, y + b * z]);
          g.line(`M${xy(p)}L${P(0, 0.1)}`, g.petal(g.color, -0.16), 1);
          g.line(`M${P(-0.12, 1)}V${n1(y + z * 1.72)}M${P(0.1, 1)}V${n1(y + z * 1.56)}M${P(0, 1)}V${n1(y + z * 1.95)}`, g.petal(g.color, 0.2), 0.8);
          g.fill(`M${P(-0.26, 0.55)}C${P(-0.5, 0.9)} ${P(-0.46, 1.2)} ${P(-0.34, 1.32)}Q${P(-0.17, 1.2)} ${P(0, 1.36)}Q${P(0.17, 1.2)} ${P(0.34, 1.32)}C${P(0.46, 1.2)} ${P(0.5, 0.9)} ${P(0.26, 0.55)}Z`, g.petal("#6b3fa0", 0.08)); g.fill(`M${P(0.06, 0.55)}L${P(0.08, 1.29)}Q${P(0.2, 1.22)} ${P(0.34, 1.32)}C${P(0.46, 1.2)} ${P(0.5, 0.9)} ${P(0.26, 0.55)}Z`, g.petal("#6b3fa0", -0.2));
          for (const s of [-1, 1]) g.fill(`M${P(0, 0)}C${P(0.2 * s, 0.1)} ${P(0.24 * s, 0.4)} ${P(0.4 * s, 0.6)}Q${P(0.7 * s, 0.86 - 0.16 * open)} ${P((0.5 + 0.44 * open) * s, 0.96 - 0.5 * open)}Q${P(0.72 * s, 1.02 - 0.1 * open)} ${P(0.3 * s, 0.92)}Q${P(0.1 * s, 0.8)} ${P(0, 0.66)}Z`, g.petal(g.color, s < 0 ? 0.12 : -0.1));
          g.fill(`M${P(0, 0.2)}Q${P(0.2, 0.6)} ${P(0, 1.02)}Q${P(-0.2, 0.6)} ${P(0, 0.2)}Z`, g.petal(g.color, 0.24));
        };
        [[-10, -31, 18, 0.5, -0.2], [10, 32, 20, 0.62, -0.2], [-6, -40, 26, 0.68, 0], [7, 40, 27, 0.42, 0], [-3, -20, 18, 0.3, 0.05], [4, 17, 19, 0.22, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.4 }), n = Math.max(3, Math.round(g.long(pts) / 12));
          g.line(soft(pts), g.petal("#9a5a4a", tone), 1.8);
          for (let k = 0; k < n; k++) { const q = lerp(0.18, 1, k / (n - 1)), p = g.on(pts, q); for (const s of [-1, 1]) g.leaf(p, turned(p[2] + s * 56), lerp(16, 11, q), 9, { c, tone: tone + (k % 2 ? 0 : 0.08), rib: i > 1 ? 0.7 : 0, limp: 0.4, lost: i * 11 + k * 2 + (s > 0) }); if (k % 2 || k === n - 1) bells.push([[p[0] + ((k + i) % 4 < 2 ? -3 : 3), p[1] + 1], i < 2 ? 9 : 11, i * 7 + k]); }
        });
        [[-60, 18], [58, 18], [-28, 21], [26, 21], [0, 22]].forEach(([a, len], i) => g.leaf([a * 0.15, 0], a, len, 11, { c, tone: i * 0.04 - 0.1, rib: 0.7, limp: 0.6, lost: 90 + i }));
        bells.forEach((b) => bell(...b));
      },
    },
    /* ---- Standing plants with hanging leaves ---- */
    ponytail: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#4c9d4a", bark = mix("#8d6b4a", "#94704a", 1 - g.h), y = -50 * g.size;
        const T = [[0, 1, 0], [0, -9, 0], [0.6, -20, 3], [0.4, -34, 0], [0, y, 0]].map((p, i, l) => [...p, i / (l.length - 1)]), fat = (q) => (q < 0.25 ? lerp(19, 23, q * 4) : q < 0.5 ? lerp(23, 9, ease((q - 0.25) * 4)) : lerp(9, 6, (q - 0.5) * 2)) * lerp(0.8, 1, g.plump);
        const fan = (list) => list.forEach(([to, up, len, tone]) => { const pts = g.vine({ x: to * 0.06, y, to, up, len, i: to, wave: 0, n: 14 }); g.fill(g.ribbon(pts, (q) => 3.7 * lerp(0.6, 1, g.plump) * Math.pow(1 - q, 0.55) + 0.4), g.green(c, tone)); });
        fan([[-40, 22, 0.5, -0.26], [41, 23, 0.56, -0.26], [-30, 30, 0.7, -0.2], [31, 31, 0.62, -0.2], [-18, 34, 0.4, -0.2], [19, 35, 0.44, -0.2]]);
        g.fill(g.ribbon(T, fat), bark); g.fill(g.ribbon(T.map((p) => [p[0] + fat(p[3]) * 0.27, p[1], p[2], p[3]]), (q) => fat(q) * 0.46), mix(bark, "#3a2418", 0.3));
        fan([[-37, 28, 0.78, -0.06], [38, 29, 0.72, -0.06], [-26, 34, 0.56, 0], [27, 35, 0.66, 0], [-42, 17, 0.62, 0.06], [43, 18, 0.5, 0.06], [-15, 38, 0.3, 0.04], [16, 38, 0.36, 0.04], [-22, 17, 0.46, 0.12], [23, 18, 0.5, 0.12], [-9, 25, 0.12, 0.16], [10, 26, 0.16, 0.16]]);
      },
    },
    dracaena: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#2f8f52", bark = mix("#a07c55", "#94704a", 1 - g.h);
        [[9, -34, 0.78, -0.16], [-6, -62, 1, 0]].forEach(([x, top, k, shade], i) => {
          const y = top * g.size, X = x * 1.25;
          g.line(`M${xy([x, 1])}L${xy([X, y])}`, bark, 5.4); g.line(`M${xy([x + 1.3, 1])}L${xy([X + 1.3, y])}`, mix(bark, "#3a2418", 0.28), 2.6);
          for (let r = 1; r < 6; r++) g.line(`M${xy([lerp(x, X, r / 6) - 2.4, (y * r) / 6])}h4.8`, mix(bark, "#3a2418", 0.36), 0.8);
          [[-30, 16, 0.42, -0.2], [30, 17, 0.4, -0.2], [-20, 27, 0.4, -0.1], [21, 28, 0.36, -0.1], [-34, 23, 0.26, 0], [34, 24, 0.3, 0], [-11, 34, 0.14, 0.02], [12, 35, 0.12, 0.04], [-22, 11, 0.36, 0.06], [22, 11, 0.38, 0.08], [-3, 26, 0.02, 0.14]].forEach(([to, up, len, tone], j) => {
            if (j > 3 && !g.keep(i * 12 + j)) return;
            const pts = g.vine({ x: X, y, to: X + to * k, side: to, up: up * k, len: len * k, i: j, wave: 0, n: 12 }), w = (z) => (q) => z * 7.4 * k * lerp(0.6, 1, g.plump) * Math.pow(Math.sin(Math.PI * clamp(0.16 + q * 0.84)), 0.75) + 0.3;
            g.fill(g.ribbon(pts, w(1)), g.green(c, tone + shade)); g.fill(g.ribbon(pts, w(0.34)), g.green("#cbd96f", Math.min(0, tone + shade)));
          });
        });
      },
    },
    weeping: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#2c8b50", bark = mix("#7a5a3e", "#94704a", 1 - g.h), y = -66 * g.size, T = [[-1, 1, 0], [2, -18, 4], [-2, -38, -6], [1, y, 6]].map((p, i, l) => [...p, i / (l.length - 1)]);
        const boughs = (list) => list.forEach(([to, up, len, tone, at], i) => {
          const pts = g.vine({ x: 0, y: y * at, to, up, len, i, wave: 1.8 }), n = Math.max(4, Math.round(g.long(pts) / 8));
          g.line(soft(pts), bark, 1.7);
          for (let k = 0; k < n; k++) { const q = lerp(0.2, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + (k === n - 1 ? 0 : s * 44)), lerp(15, 11, q), 8.6, { c, tone: tone + (k % 3 ? 0 : 0.1), rib: tone < -0.1 ? 0 : 0.6, limp: 0.4, lost: i * 13 + k + (tone < -0.1 ? 90 : 0) }); }
        });
        boughs([[-39, 21, 0.66, -0.24, 0.9], [40, 22, 0.72, -0.24, 0.9], [-22, 28, 0.44, -0.2, 1], [23, 28, 0.5, -0.2, 1], [-9, 26, 0.24, -0.2, 1], [10, 27, 0.2, -0.2, 1]]);
        g.fill(g.ribbon(T, (q) => lerp(7.5, 3.4, q)), bark); g.fill(g.ribbon(T.map((p) => [p[0] + lerp(1.9, 0.9, p[3]), p[1], p[2], p[3]]), (q) => lerp(3.6, 1.6, q)), mix(bark, "#3a2418", 0.32));
        boughs([[-31, 27, 0.8, 0, 1], [32, 28, 0.62, 0, 1], [-41, 15, 0.42, 0.05, 0.94], [41, 16, 0.5, 0.05, 0.94], [-16, 24, 0.34, 0.07, 1], [17, 25, 0.4, 0.07, 1], [-3, 17, 0.1, 0.12, 1.06]]);
      },
    },
    bleeding: {
      type: "flower", color: "#e4568d", drape: true,
      draw(g) {
        const c = "#5aa565";
        const heart = (p, z, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.6) { g.lost++; return; }
          z *= lerp(0.7, 1, g.h) * lerp(0.8, 1, g.bloom);
          const x = p[0], y = p[1] + 4, P = (a, b) => xy([x + a * z, y + b * z]), half = (s) => `M${P(0, 0.16)}C${P(0.1 * s, -0.16)} ${P(0.62 * s, -0.14)} ${P(0.6 * s, 0.34)}C${P(0.58 * s, 0.66)} ${P(0.2 * s, 0.8)} ${P(0, 1.06)}Z`;
          g.line(`M${xy(p)}L${P(0, 0.14)}`, g.petal("#a8485f"), 0.9);
          g.fill(`M${P(-0.1, 0.9)}Q${P(-0.26, 1.3)} ${P(0, 1.52)}Q${P(0.26, 1.3)} ${P(0.1, 0.9)}Z`, g.petal("#ffffff"));
          g.fill(half(-1), g.petal(g.color, 0.14)); g.fill(half(1), g.petal(g.color, -0.12));
        };
        /* Low leaves in groups of three */
        [[-62, 34, -0.2], [60, 35, -0.2], [-36, 42, -0.08], [37, 41, -0.08], [-12, 40, 0.02], [15, 36, 0.06], [-74, 22, 0.06], [73, 22, 0.08]].forEach(([a, len, tone], i) => {
          const pts = g.stem({ a, len: len * 0.62, bend: a * 0.3, limp: 0.8, n: 8 }), p = pts[8]; g.line(soft(pts), g.green("#8a7a55"), 1.5);
          for (const s of [-56, 56, 0]) g.leaf(p, p[2] + s, s ? 15 : 19, s ? 11 : 13, { c, tone: tone + (s ? 0 : 0.08), rib: i > 3 ? 0.7 : 0, limp: 0.7, lost: i * 4 + s });
        });
        [[-6, -45, 72, 0.16, -1], [6, 46, 80, 0.2, 1], [-2, -31, 90, 0.02, -1], [3, 27, 56, 0.26, 1]].forEach(([x, to, up, len, s], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 0, n: 22 }), n = i === 3 ? 5 : 7;
          g.line(soft(pts), g.petal("#a8566a", i === 2 ? -0.1 : 0), 1.9);
          for (let k = 0; k < n; k++) { const q = lerp(0.42, 1, k / (n - 1)); heart(g.on(pts, q), lerp(11.5, 6.5, k / (n - 1)), i * 8 + k); }
        });
      },
    },
    /* ---- Flowers ---- */
    tulip: {
      type: "flower", color: "#e8474c",
      draw(g) {
        const c = "#4fa564", blade = (a, len, bend, w, tone) => { const pts = g.stem({ a, len, bend, limp: 0.7 }); g.fill(g.ribbon(pts, (q) => w * g.plump * Math.sin(Math.PI * clamp(0.18 + q * 0.82)) + 0.4), g.green(c, tone)); };
        const cup = (p, z, tone) => {
          const a = p[2], open = lerp(0.68, 1.12, g.bloom), Z = z * lerp(0.74, 1, g.h), P = (u, v) => xy(from(p[0], p[1], a, u * Z, v * Z * 0.5));
          g.fill(`M${P(0, 0)}C${P(0, 1)} ${P(0.5, 1.1)} ${P(1.02, 0.94 * open)}Q${P(0.8, 0.5)} ${P(0.96, 0)}Q${P(0.8, -0.5)} ${P(1.02, -0.94 * open)}C${P(0.5, -1.1)} ${P(0, -1)} ${P(0, 0)}Z`, g.petal(g.color, -0.2 + tone));
          g.fill(`M${P(0, 0)}C${P(-0.02, -1)} ${P(0.5, -1.2)} ${P(0.98, -0.9 * open)}C${P(0.8, -0.2)} ${P(0.4, 0)} ${P(0, 0)}Z`, g.petal(g.color, 0.06)); g.fill(`M${P(0, 0)}C${P(-0.02, 1)} ${P(0.5, 1.2)} ${P(0.98, 0.9 * open)}C${P(0.8, 0.2)} ${P(0.4, 0)} ${P(0, 0)}Z`, g.petal(g.color, -0.1));
          g.fill(`M${P(0, 0)}C${P(0.1, -0.74)} ${P(0.66, -0.7)} ${P(0.97, 0)}C${P(0.66, 0.7)} ${P(0.1, 0.74)} ${P(0, 0)}Z`, g.petal(g.color, 0.2));
          g.see(from(p[0], p[1], a, Z));
        };
        blade(-24, 52, -20, 12, -0.2); blade(26, 50, 20, 12, -0.2);
        [[-17, 62, 2, 25, -1], [16, 66, 2, 25, 1], [-1, 80, 3, 28, 1]].forEach(([a, len, bend, z, side], i) => { const pts = g.stem({ a, len, bend, limp: 0.96, side, lift: 17 }); g.line(soft(pts), g.green("#5fae5a", i < 2 ? -0.1 : 0), 3.2); cup(pts[12], z, i < 2 ? -0.02 : 0); });
        blade(-9, 46, -22, 13, 0.02); blade(12, 40, 22, 13, 0.1);
      },
    },
    daisy: {
      type: "flower", color: "#ffffff",
      draw(g) {
        const c = "#3f9d50";
        [[-58, 26, -24, -0.2], [58, 26, 24, -0.2], [-34, 32, -20, 0], [36, 32, 20, 0], [-8, 26, -8, 0.06], [14, 28, 10, 0.1]].forEach(([a, len, , tone], i) => g.leaf([0, 0], a, len, 12, { c, tone, lost: i }));
        [[-30, 58, -6, 11.5, -1], [31, 54, 8, 11, 1], [-11, 74, -2, 12.5, -1], [15, 78, 2, 12.5, 1], [2, 54, -2, 12, 1]].forEach(([a, len, bend, r, side], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.98, side, lift: 6 });
          g.line(soft(pts), g.green("#5aa550", i < 2 ? -0.14 : 0), 2.2);
          g.head(pts[12], r, (z) => { const w = g.color === "#ffffff" ? "#dfe6ee" : g.color; g.ring(13, z, z * 0.46, g.petal(w, g.color === "#ffffff" ? 0 : -0.16), { point: 0, gone: 1, turn: 14 }); g.ring(13, z * 0.94, z * 0.44, g.petal(g.color), { point: 0, gone: 1 }); g.dot([0, 0], z * 0.36, ramp([[0, "#5d4228"], [0.4, "#c98f2e"], [1, "#ffc62e"]], g.h)); g.dot([z * 0.08, z * 0.1], z * 0.22, ramp([[0, "#4a3320"], [0.4, "#b07820"], [1, "#eda51c"]], g.h)); });
        });
      },
    },
    sunflower: {
      type: "flower", color: "#fbb917",
      draw(g) {
        const c = "#3f9a4a", pts = g.stem({ a: -2, len: 84, bend: 5, limp: 0.9, side: 1, lift: 14 });
        g.line(soft(pts), g.green("#5a9f48"), 4.6);
        [[0.2, -1, 27, -0.06], [0.33, 1, 30, 0], [0.52, -1, 28, 0.04], [0.68, 1, 23, 0.1]].forEach(([q, s, len, tone], i) => { const p = g.on(pts, q), b = from(p[0], p[1], s * 62, 6); g.line(`M${xy(p)}L${xy(b)}`, g.green("#5a9f48"), 2); g.leaf(b, s * lerp(80, 62, q), len, 21, { c, tone, rib: 1, shape: "heart", lost: i + 3 }); });
        g.head(pts[12], 23, (z) => {
          g.ring(15, z, z * 0.42, g.petal(g.color, -0.16), { turn: 12, gone: 1 }); g.ring(15, z * 0.95, z * 0.4, g.petal(g.color), { gone: 1 });
          g.dot([0, 0], z * 0.47, g.h < 0.3 ? "#4a3423" : "#6b3f1f"); g.dot([0, 0], z * 0.3, g.h < 0.3 ? "#3a281b" : "#4b2a16");
          for (let i = 0; i < 11; i++) g.dot(from(0, 0, i * 32.7, z * 0.385), z * 0.032, "#e0a040");
        });
      },
    },
    lavender: {
      type: "flower", color: "#8b6fd6",
      draw(g) {
        const c = "#7ea67c";
        [[-40, 26], [40, 26], [-24, 32], [26, 32], [-8, 28], [10, 30], [-54, 18], [54, 18]].forEach(([a, len], i) => g.leaf([0, 0], a, len, 5.5, { c, tone: i % 2 ? -0.12 : 0.04, lost: i }));
        [[-34, 64, -8], [33, 62, 9], [-24, 76, -4], [23, 74, 5], [-13, 84, -3], [14, 82, 4], [-4, 74, -2], [5, 90, 1], [-1, 60, 6]].forEach(([a, len, bend], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.88 });
          g.line(soft(pts), g.green("#76a06c", i < 4 ? -0.12 : 0), 1.7);
          const n = 7; let l = "", d = "";
          for (let k = 0; k < n; k++) { const p = g.on(pts, lerp(0.6, 0.97, k / (n - 1))), r = lerp(4, 2.3, k / (n - 1)) * lerp(0.6, 1, g.h); for (const s of [-1, 1]) { const q = from(p[0], p[1], p[2], 0, s * r * 0.72), B = (u, v) => xy(from(q[0], q[1], p[2] + s * 34, u, v)), t = `M${B(-r * 0.8, 0)}Q${B(0, -r)} ${B(r * 1.25, 0)}Q${B(0, r)} ${B(-r * 0.8, 0)}Z`; if (s < 0) l += t; else d += t; } }
          const T = i < 4 ? -0.14 : 0;
          g.fill(d, g.petal(g.color, T - 0.12)); g.fill(l, g.petal(g.color, i < 4 ? 0 : 0.14)); g.dot(from(pts[12][0], pts[12][1], pts[12][2], 1), 1.9 * lerp(0.6, 1, g.h), g.petal(g.color, i < 4 ? 0 : 0.2)); g.see(pts[12], 3);
        });
      },
    },
    rose: {
      type: "flower", color: "#de3667",
      draw(g) {
        const c = "#22804f";
        [[-24, 56, -4, 12, -1, -0.14], [25, 60, 3, 12, 1, -0.14], [0, 80, 3, 15, 1, 0]].forEach(([a, len, bend, r, side, tone], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.84, side, lift: 8 });
          g.line(soft(pts), g.green("#4a8a48", tone), 3);
          let t = ""; for (const q of [0.2, 0.42, 0.62]) { const p = g.on(pts, q); t += `M${xy(from(p[0], p[1], p[2], 0, 1))}L${xy(from(p[0], p[1], p[2], 2.4, 4.2))}`; } g.line(t, g.green("#4a8a48", -0.2), 1.3);
          [[0.3, 1], [0.48, -1], [0.7, 1]].forEach(([q, s], k) => { const p = g.on(pts, q); for (const [b, l] of [[96, 13], [28, 13], [60, 17]]) g.leaf(p, p[2] * 0.4 + s * (i === 1 ? -1 : 1) * b, l, 11, { c, tone: tone + (l > 14 ? 0.05 : -0.05), lost: i * 9 + k * 3 }); });
          g.head(pts[12], r, (z) => {
            const P = (tn) => g.petal(g.color, tn), open = lerp(0.72, 1, g.bloom), Z = z * open;
            g.fill(`M${n1(-z * 0.5)} ${n1(z * 0.4)}L${n1(-z * 0.85)} ${n1(z * 0.92)}L0 ${n1(z * 0.78)}L${n1(z * 0.85)} ${n1(z * 0.92)}L${n1(z * 0.5)} ${n1(z * 0.4)}Z`, g.green("#3c8a45"));
            for (const [b, q, tn] of [[-68, 0.5, -0.16], [68, 0.5, -0.24], [180, 0.36, -0.1], [-128, 0.44, -0.05], [128, 0.44, -0.16], [0, 0.36, -0.2]]) g.dot(from(0, 0, b, Z * q), Z * 0.56, P(tn));
            g.dot([0, -Z * 0.05], Z * 0.6, P(0.04)); g.dot([Z * 0.04, -Z * 0.1], Z * 0.43, P(-0.14)); g.dot([0, -Z * 0.12], Z * 0.3, P(0.16));
            g.line(`M${n1(-Z * 0.13)} ${n1(-Z * 0.1)}a${n1(Z * 0.13)} ${n1(Z * 0.13)} 0 1 1 ${n1(Z * 0.18)} ${n1(Z * 0.1)}`, P(-0.3), z * 0.09);
          });
        });
      },
    },
    orchid: {
      type: "flower", color: "#d96fc4",
      draw(g) {
        const c = "#2f8a55";
        [[-66, 38, 15, -0.12], [64, 40, 15, -0.12], [-40, 34, 15, 0.02], [42, 33, 15, 0.08]].forEach(([a, len, w, tone], i) => g.leaf([0, 0], a, len, w, { c, tone, rib: 0.9, limp: 0.62 }));
        [[-5, 104, -66, -1, 4], [10, 84, 66, 1, 3]].forEach(([a, len, bend, side, n], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.8, side });
          g.line(soft(pts), g.green("#6c8f4a", -0.1), 2.2);
          for (let k = 0; k < n; k++) {
            const q = lerp(0.46, 0.97, k / (n - 1)), p = g.on(pts, q), r = lerp(13.5, 9.5, k / (n - 1));
            if (g.h < 0.4 && k % 2) { g.lost++; continue; }
            const at = [p[0] + side * 1.5, p[1] + r * 0.42, clamp(p[2] * 0.3, -40, 40)];
            g.head(at, r, (z) => {
              g.ring(3, z, z * 0.62, g.petal(g.color, -0.1), { point: 1 });
              for (const s of [-1, 1]) g.fill(`M0 0C${n1(s * z * 0.2)} ${n1(-z * 0.85)} ${n1(s * z * 1.1)} ${n1(-z * 0.75)} ${n1(s * z)} ${n1(-z * 0.05)}C${n1(s * z * 0.9)} ${n1(z * 0.4)} ${n1(s * z * 0.3)} ${n1(z * 0.3)} 0 0Z`, g.petal(g.color, s < 0 ? 0.3 : 0.16));
              g.fill(`M0 ${n1(-z * 0.1)}C${n1(z * 0.32)} ${n1(z * 0.05)} ${n1(z * 0.26)} ${n1(z * 0.5)} 0 ${n1(z * 0.52)}C${n1(-z * 0.26)} ${n1(z * 0.5)} ${n1(-z * 0.32)} ${n1(z * 0.05)} 0 ${n1(-z * 0.1)}Z`, g.petal(g.color, -0.42)); g.dot([0, -z * 0.02], z * 0.13, g.h < 0.3 ? "#a07a3a" : "#ffd95e");
            });
          }
        });
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* Where a plant stands. Every pot gets darker up to the moisture.     */
  /* ------------------------------------------------------------------ */
  const DRY_SOIL = "#b8895c", WET_SOIL = "#3b2418";
  const soil = (m) => ramp([[0, DRY_SOIL], [0.35, "#8a5f3f"], [1, "#4a2e1f"]], m);
  let clips = 0;
  /* `h` height, `r` half of the opening, `scale` of the plant in it */
  const PLACES = {
    ground: { h: 0, r: 0, scale: 1, draw: (m) => `<path d="M-19 1.5Q-9 -4.4 0 -4.4T19 1.5Z" fill="${soil(m)}"/>` },
    pot: {
      h: 35, r: 23, scale: 0.86, color: "#cf7044",
      draw(m, c) {
        const dark = mix(c, "#4a1c10", 0.24), X = (y) => 14.5 + (y / 27) * 5, y = lerp(1.5, 26, m), damp = `M${-n1(X(0))} 0L${-n1(X(y))} ${-n1(y)}Q${n1(-X(y) / 2)} ${n1(-y - 1.6)} 0 ${-n1(y)}T${n1(X(y))} ${-n1(y)}L${n1(X(0))} 0Z`;
        return `<path d="M-14.5 0L-19.8 -28H19.8L14.5 0Z" fill="${c}"/><path d="M4 0L6 -28H19.8L14.5 0Z" fill="${dark}"/><path d="${damp}" fill="#4a1c10" opacity=".42"/><path d="M-20 -26.5H20L19.5 -23.5H-19.5Z" fill="#4a1c10" opacity=".28"/><rect x="-23" y="-36" width="46" height="10" rx="2" fill="${mix(c, "#ffffff", 0.1)}"/><path d="M7 -36H21A2 2 0 0 1 23 -34V-28A2 2 0 0 1 21 -26H7Z" fill="${dark}"/><path d="M-19.5 -36Q-9 -40 0 -40T19.5 -36Z" fill="${soil(m)}"/>`;
      },
    },
    ceramic: {
      h: 34, r: 21, scale: 0.86, color: "#f3ede1",
      draw(m, c) {
        const id = `mai-pot-${++clips}`, body = "M-12 0C-26 -3 -27 -24 -20 -35H20C27 -24 26 -3 12 0Z", y = lerp(2, 31, m), dark = mix(c, "#24343f", 0.16);
        return `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><path d="${body}" fill="${c}"/><rect x="7" y="-36" width="22" height="37" fill="${dark}"/><path d="M-30 1V${-n1(y)}Q-15 ${-n1(y + 3)} 0 ${-n1(y)}T30 ${-n1(y)}V1Z" fill="#2c6f86" opacity=".78"/><path d="M7 1V-40H30V1Z" fill="#0d2f3c" opacity=".14"/></g><rect x="-21.5" y="-36.5" width="43" height="4.4" rx="2.2" fill="${mix(c, "#ffffff", 0.35)}"/><path d="M-18 -36.5Q-9 -40 0 -40T18 -36.5Z" fill="${soil(m)}"/>`;
      },
    },
    glass: {
      h: 36, r: 21, scale: 0.86, color: "#ffffff",
      draw(m, c) {
        const id = `mai-pot-${++clips}`, body = "M-17 0Q-21 0 -21 -4V-31Q-21 -35 -18 -36H18Q21 -35 21 -31V-4Q21 0 17 0Z", y = lerp(3, 32, m), stones = [[-14, -3, 3.6], [-6, -2.6, 3.2], [1.5, -3, 3.7], [9, -2.6, 3.1], [15, -3.2, 3.5]].map(([a, b, r], i) => `<ellipse cx="${a}" cy="${b}" rx="${r + 0.6}" ry="${r}" fill="${i % 2 ? "#d9d4c8" : "#b9b6ad"}"/>`).join("");
        return `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><rect x="-22" y="-37" width="44" height="38" fill="${mix(c, "#cfeaf0", 0.5)}" opacity=".5"/><rect x="-22" y="-37" width="44" height="38" fill="#b98c60"/><path d="M-22 1V${-n1(y)}Q-11 ${-n1(y + 3)} 0 ${-n1(y)}T22 ${-n1(y)}V1Z" fill="${WET_SOIL}"/>${stones}<rect x="-17.5" y="-40" width="4" height="34" rx="2" fill="#fff" opacity=".42"/><rect x="-11.6" y="-40" width="1.7" height="28" rx=".8" fill="#fff" opacity=".3"/></g><path d="${body}" fill="none" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.5"/><path d="M-18 -35.6Q-9 -39.6 0 -39.6T18 -35.6Z" fill="${soil(m)}"/><path d="M-20 -36.4H20" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
      },
    },
    tall: {
      h: 84, r: 21, scale: 0.8, color: "#e9dfcf",
      draw(m, c) {
        const X = (y) => 13 + (y / 84) * 8, y = lerp(3, 78, m), dark = mix(c, "#24343f", 0.2);
        return `<path d="M-13 0L-21 -84H21L13 0Z" fill="${c}"/><path d="M${-n1(X(0))} 0L${-n1(X(y))} ${-n1(y)}Q${n1(-X(y) / 2)} ${n1(-y - 3)} 0 ${-n1(y)}T${n1(X(y))} ${-n1(y)}L${n1(X(0))} 0Z" fill="#2c6f86" opacity=".72"/><path d="M4 0L7 -84H21L13 0Z" fill="${dark}" opacity=".42"/><path d="M-20.4 -78H20.4L20 -75H-20Z" fill="#24343f" opacity=".2"/><rect x="-23" y="-85" width="46" height="7" rx="1.6" fill="${mix(c, "#ffffff", 0.35)}"/><path d="M7 -85H21.4A1.6 1.6 0 0 1 23 -83.4V-79.6A1.6 1.6 0 0 1 21.4 -78H7Z" fill="${dark}"/><path d="M-19.5 -85Q-9 -89 0 -89T19.5 -85Z" fill="${soil(m)}"/>`;
      },
    },
    box: {
      h: 29, r: 33, scale: 0.9, color: "#b98350",
      draw(m, c) {
        const dark = mix(c, "#3a2010", 0.3), y = lerp(4, 25, m);
        return `<path d="M-29 0H-22V-6H-29ZM22 0H29V-6H22Z" fill="${mix(c, "#3a2010", 0.5)}"/><rect x="-33" y="-29" width="66" height="26" rx="1.6" fill="${c}"/><path d="M-33 -4.6V${-n1(y + 1)}Q-16 ${-n1(y + 3)} 0 ${-n1(y + 1)}T33 ${-n1(y + 1)}V-4.6A1.6 1.6 0 0 1 31.4 -3H-31.4A1.6 1.6 0 0 1 -33 -4.6Z" fill="#3a2010" opacity=".4"/><path d="M-33 -20.4H33M-33 -11.6H33" stroke="${dark}" stroke-width="1.3"/><path d="M-27 -29V-3M27 -29V-3" stroke="${mix(c, "#ffffff", 0.22)}" stroke-width="4"/><path d="M-30 -29Q-15 -33 0 -33T30 -29Z" fill="${soil(m)}"/>`;
      },
    },
  };

  /* Ways to hold a pot up. `lift` is the height of its bottom, `back` is behind the pot and `front` before it. `top` is the height of the rail. */
  const WOOD = "#ecd9b4", CORD = "#e6d3ae";
  const MOUNTS = {
    none: { lift: 0, back: () => "", front: () => "" },
    cords: {
      lift: 88,
      back: (P, top) => { const y = -88 - P.h; return `<path d="M0 ${n1(-top)}L${-P.r} ${n1(y + 2)}M0 ${n1(-top)}L${P.r} ${n1(y + 2)}" fill="none" stroke="${CORD}" stroke-width="1.6"/><path d="M0 ${n1(-top - 3)}V${n1(-top + 7)}" stroke="${CORD}" stroke-width="3.4" stroke-linecap="round"/>`; },
      front: (P) => { const y = -88 - P.h, r = P.r; return `<path d="M${-r} ${n1(y + 2)}C${-r} ${n1(y + P.h * 0.7)} ${n1(-r * 0.5)} -86 0 -82M${r} ${n1(y + 2)}C${r} ${n1(y + P.h * 0.7)} ${n1(r * 0.5)} -86 0 -82" fill="none" stroke="${CORD}" stroke-width="1.6"/><path d="M-1.8 -80L-4 -66M0 -80V-63M1.8 -80L4 -66" stroke="${CORD}" stroke-width="1.5" stroke-linecap="round"/><circle cy="-81.5" r="3.2" fill="${CORD}"/>`; },
    },
    shelf: { lift: 88, back: (P) => { const w = P.r + 11; return `<path d="M${-w + 7} -83H${-w + 19}L${-w + 7} -68ZM${w - 7} -83H${w - 19}L${w - 7} -68Z" fill="#123f42"/><rect x="${-w}" y="-88" width="${w * 2}" height="5.4" rx="1" fill="${WOOD}"/><path d="M${-w} -83.4H${w}V-82A1 1 0 0 1 ${w - 1} -81H${-w + 1}A1 1 0 0 1 ${-w} -82Z" fill="#b9a273"/>`; }, front: () => "" },
    stand: { lift: 70, back: (P) => { const w = P.r + 1; return `<path d="M${-w + 7} -66L${-w - 4} 0M${w - 7} -66L${w + 4} 0" stroke="#b98350" stroke-width="4.4" stroke-linecap="round"/><path d="M0 -66V-3" stroke="#8a5c36" stroke-width="4" stroke-linecap="round"/><path d="M${-w + 1} -26H${w - 1}" stroke="#8a5c36" stroke-width="2.6"/><rect x="${-w - 2}" y="-70" width="${w * 2 + 4}" height="6" rx="2" fill="#c8935e"/><path d="M4 -70H${w}A2 2 0 0 1 ${w + 2} -68V-66A2 2 0 0 1 ${w} -64H4Z" fill="#a06f42"/>`; }, front: () => "" },
  };
  /* Where a plant lives when the options don't say it: the hanging ones in a pot on cords, the others in the ground */
  const homeOf = (plant, p = {}) => { const hangs = (KINDS[plant] || KINDS.leafy).trail, place = p.place || (hangs || (p.mount && p.mount !== "none") ? "pot" : "ground"); return { place, mount: place === "ground" ? "none" : p.mount || (hangs && place !== "tall" ? "cords" : "none") }; };
  const mountOf = (p) => MOUNTS[p.mount] || MOUNTS.none;
  /* How high a plant can get, with everything under it */
  const roomFor = (p) => { const P = PLACES[p.place] || PLACES.ground, K = KINDS[p.plant] || KINDS.leafy, up = mountOf(p).lift + P.h; return p.mount === "cords" ? up + (K.trail ? 66 : 112 * P.scale + 14) : up + (K.trail ? 38 : 112) * P.scale; };

  /* Water that the soil can't take: a flat puddle in front of the plant, `w` from 0 to 1 */
  function puddle(x, y, k, w, place = "ground") {
    if (!(w > 0)) return "";
    const r = (place === "ground" ? 33 : PLACES[place].r + 14) * k * lerp(0.3, 1, w), h = 4.6 * k * lerp(0.4, 1, w), P = (a, b) => xy([x + a * r, y + b * h]);
    return `<g opacity="${n1(w * 10) / 10}"><path d="M${P(-1, 0)}C${P(-1, -0.9)} ${P(-0.5, -0.7)} ${P(-0.2, -1)}S${P(0.7, -1)} ${P(0.86, -0.5)}S${P(1.1, 0.6)} ${P(0.62, 0.8)}S${P(0.1, 0.8)} ${P(-0.3, 1.05)}S${P(-1, 0.8)} ${P(-1, 0)}Z" fill="#5fb4d8"/><path d="M${P(-0.62, -0.1)}Q${P(-0.2, -0.62)} ${P(0.22, -0.3)}M${P(0.34, 0.16)}Q${P(0.5, -0.04)} ${P(0.66, 0.08)}" fill="none" stroke="#dff4fb" stroke-width="${n1(1.3 * k)}" stroke-linecap="round"/></g>`;
  }

  /* One plant with its pot, standing on 0,0. `moisture` is 0 to 1. Returns the drawing and the height of its top. */
  function drawPlant({ plant = "leafy", place = "ground", health = 1, soak = 0, moisture = health, color, pot_color, seed = 1, flip = false, mount = "none", rail = 0 }) {
    const K = KINDS[plant] || KINDS.leafy, P = PLACES[place] || PLACES.ground, z = P.scale, M = MOUNTS[mount] || MOUNTS.none, up = M.lift + P.h, deep = up / z - 2;
    const g = new Sketch(health, { seed, soak, color: color ? toHexColor(COLORS[color] || color, K.color) : K.color, drop: Math.max(6, deep), floor: K.trail || K.drape ? () => deep : (x) => (P.h && Math.abs(x) * z > P.r + 1 ? (up - 5) / z : -2) });
    K.draw(g);
    const plantOnly = g.out; g.out = ""; if (!P.h || g.lost > 3) { const f = g.floor; g.floor = () => (P.h ? up / z : 0) - (M.lift ? 2.6 : 1); g.fallen(undefined, P.h ? 40 : 32); g.floor = f; }
    const s = flip ? -1 : 1, pot = P.draw(clamp(moisture), pot_color ? toHexColor(COLORS[pot_color] || pot_color, P.color) : P.color);
    const at = `translate(0 ${n1(-up - (P.h ? 2.4 : 0))}) scale(${n1(s * z * 100) / 100} ${n1(z * 100) / 100})`, held = M.lift ? `<g transform="translate(0 ${-M.lift})">${pot}</g>` : pot;
    return { svg: `${M.back(P, rail || roomFor({ plant, place, mount }))}${held}${M.front(P)}<g transform="${at}">${g.out}<g class="sway">${plantOnly}</g></g>`, top: -up + g.top * z };
  }

  /* ------------------------------------------------------------------ */
  /* The scene: one ground for everybody                                 */
  /* ------------------------------------------------------------------ */
  const SKY = { day: ["#15565c", "#4a9791", "#cfe8dc"], night: ["#0a1a24", "#1b4350", "#4a7f82"] };
  const STRIP = { soil: WET_SOIL, shelf: "#123f42" };

  /* Sizes in card pixels. More plants, smaller plants. */
  function layout({ width, head = 0, plants, percent = "below", ground = "auto", watered = "none" }) {
    const n = Math.max(1, plants.length), garden = ground === "soil" || (ground === "auto" && plants.some((p) => (p.place || "ground") === "ground")), side = 10, slot = (width - side * 2) / n;
    const k = clamp(slot / 94, 0.5, 1.26), rail = Math.max(...plants.map(roomFor), 100), tall = rail * k;
    const base = Math.round(head + tall + (percent === "above" ? 34 : 8)), deep = garden ? 42 : 9, lines = { none: 0, both: slot < 150 ? 2 : 1, date_time: slot < 104 ? 2 : 1, calendar: 2.4 }[watered] ?? 1;
    const strip = Math.round((percent === "below" ? 64 : 44) + (lines ? lines * 16 + 3 : 0));
    return { width, garden, slot, lines, k, rail: plants.some((p) => p.mount === "cords") ? rail : 0, base, deep, strip, line: base + deep, height: base + deep + strip, xs: plants.map((_, i) => side + slot * (i + 0.5)) };
  }
  const surface = (L, x) => L.base + (L.garden ? 2.4 * Math.sin((x / L.width) * 7.5 + 0.6) : 0);

  /* Damp soil rises under every plant as high as its moisture. `list` holds { x, m } of the plants in the ground. */
  function damp(L, list, x) {
    const P = list.length ? list : [{ x: 0, m: 0.42 }];
    let m = P[0].m;
    for (let i = 0; i < P.length; i++) { if (x >= P[i].x) { const q = P[i + 1]; m = q ? lerp(P[i].m, q.m, ease((x - P[i].x) / (q.x - P[i].x))) : P[i].m; } }
    return L.base + 9 + (1 - clamp(m)) * (L.deep - 10) + 0.8 * Math.sin(x * 0.07 + 1);
  }

  function groundSvg(L, plants) {
    const w = L.width, H = L.height, N = Math.max(12, Math.round(w / 8)), X = (i) => (i * w) / N, across = (f) => Array.from({ length: N + 1 }, (_, i) => xy([X(i), f(X(i))])).join("L");
    const pools = plants.map((p) => puddle(p.x, surface(L, p.x) + 3, L.k, p.w, p.place)).join("");
    if (L.rail) { const y = L.base - L.rail * L.k; return `<rect y="${n1(y - 2)}" width="${w}" height="4" fill="${WOOD}"/><rect y="${n1(y + 2)}" width="${w}" height="1.6" fill="#0a2b2e" opacity=".35"/>` + groundSvg({ ...L, rail: 0 }, plants); }
    if (!L.garden) return `<rect y="${n1(L.base)}" width="${w}" height="${H - L.base}" fill="${STRIP.shelf}"/><rect y="${n1(L.base)}" width="${w}" height="6" fill="#ecd9b4"/><rect y="${n1(L.base + 6)}" width="${w}" height="3" fill="#0a2b2e"/>${pools}`;
    const own = plants.filter((p) => p.place === "ground").map((p) => ({ x: p.x, m: p.m, h: p.h, w: p.w, seed: p.seed })), wet = (x) => damp(L, own, x), k = L.k;
    let out = `<path d="M0 ${H}L${across((x) => surface(L, x))}L${w} ${H}Z" fill="${DRY_SOIL}"/><path d="M${across((x) => surface(L, x) + 1)}" fill="none" stroke="#d3a677" stroke-width="2"/>`;
    /* Pebbles, always the same ones */
    for (let i = 0; i < Math.round(w / 34); i++) { const x = (i + 0.2 + 0.6 * hash(i + 3)) * 34, y = L.base + 9 + hash(i + 21) * (L.deep - 12), r = 1.4 + hash(i + 8) * 2.2; out += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(r * 1.35)}" ry="${n1(r)}" fill="${i % 3 ? "#a3764b" : "#cfa57a"}"/>`; }
    /* Cracks where it is dry */
    for (const p of own) {
      const a = clamp((0.26 - p.m) / 0.16);
      if (a <= 0) continue;
      let d = "";
      for (const [dx, long] of [[-33, 14], [-13, 20], [17, 17], [36, 11]]) { const x = p.x + dx * k, y = surface(L, x), z = long * (0.5 + 0.5 * a); d += `M${xy([x, y])}l${n1(2.4)} ${n1(z * 0.36)}l-4 ${n1(z * 0.3)}l2.2 ${n1(z * 0.34)}M${xy([x - 1.5, y + z * 0.64])}l-4.5 ${n1(z * 0.16)}`; }
      out += `<path d="${d}" fill="none" stroke="#6f492d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="${n1(a * 10) / 10}"/>`;
    }
    out += `<path d="M0 ${H}L${across((x) => wet(x) - 6)}L${w} ${H}Z" fill="#7c5335"/><path d="M0 ${H}L${across(wet)}L${w} ${H}Z" fill="${STRIP.soil}"/>`;
    /* Roots go down to the damp part */
    for (const p of own) {
      let d = ""; const y = surface(L, p.x), z = lerp(0.62, 1, p.h) * (L.deep - 8);
      for (const [dx, dy] of [[-17, 0.62], [-8, 0.9], [1, 1], [10, 0.86], [19, 0.58]]) d += `M${xy([p.x + dx * 0.1, y])}C${xy([p.x + dx * 0.16 * k, y + z * dy * 0.45])} ${xy([p.x + dx * k, y + z * dy * 0.4])} ${xy([p.x + dx * k * 1.1, y + z * dy])}`;
      out += `<path d="${d}" fill="none" stroke="${mix("#a57c55", "#f0d3ab", p.h)}" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`;
      /* Water between the grains, where the soil is full */
      if (p.w > 0) for (let i = 0; i < 11; i++) out += `<circle cx="${n1(p.x + (hash(i + p.seed * 5) - 0.5) * 78 * k)}" cy="${n1(y + 11 + hash(i + 30) * (L.deep - 13))}" r="${n1(1 + hash(i + 60) * 1.3)}" fill="#7cc4e2" opacity="${n1(p.w * 8) / 10}"/>`;
    }
    return out + pools;
  }

  function skySvg(L, night, id) {
    const w = L.width, b = L.base, C = SKY[night ? "night" : "day"], light = night ? 0.09 : 0.2;
    const disc = L.garden ? "" : `<circle cx="${n1(w * 0.76)}" cy="${n1(b - 62)}" r="78" fill="#fff" opacity="${night ? 0.06 : 0.16}"/>`;
    const hills = L.garden ? `<path d="M0 ${b + 6}V${b - 34}C${n1(w * 0.16)} ${b - 58} ${n1(w * 0.32)} ${b - 50} ${n1(w * 0.48)} ${b - 28}S${n1(w * 0.82)} ${b - 46} ${w} ${b - 56}V${b + 6}Z" fill="#fff" opacity="${light}"/><path d="M0 ${b + 6}V${b - 12}C${n1(w * 0.2)} ${b - 20} ${n1(w * 0.36)} ${b - 4} ${n1(w * 0.56)} ${b - 16}S${n1(w * 0.86)} ${b - 34} ${w} ${b - 20}V${b + 6}Z" fill="${night ? "#3b7274" : "#9fd0b8"}" opacity=".6"/>` : "";
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".42" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs><rect width="${w}" height="${b + 6}" fill="url(#${id})"/>${disc}${hills}`;
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
    .scene{position:relative;overflow:hidden;color:#fff}.plain{color:var(--primary-text-color)}
    .scene>svg{position:absolute;left:0;top:0;display:block}
    .hd{position:relative;padding:16px 16px 0;pointer-events:none}
    .sub{font-size:13px;line-height:19px;opacity:.93}
    .plain .sub{color:var(--secondary-text-color);opacity:1}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .tags{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
    .tag{position:absolute;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:9px 3px 0;text-align:center;color:#fff;pointer-events:auto;box-sizing:border-box}
    .tag span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:18px}
    .tag b,.over{font-size:17px;font-weight:500;line-height:24px;font-variant-numeric:tabular-nums;border-radius:12px;padding:0 8px;margin-bottom:2px}
    .tag .when{display:flex;flex-direction:column;align-items:center;margin-top:2px;max-width:100%;font-size:12px;line-height:16px;opacity:.86}.when i{font-style:normal;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.tight .when{font-size:11px;letter-spacing:-.01em}.tight .when svg{display:none}.when svg{vertical-align:-1.5px;margin-right:3px}
    .page{display:grid;width:36px;margin-top:3px;border-radius:5px;overflow:hidden;background:#fff;color:#23302c;text-align:center;font-style:normal}.page i{font-style:normal;background:#5fb4d8;color:#0b2a38;font-size:10px;line-height:13px;font-weight:500}.page em{font-style:normal;font-size:16px;line-height:21px;font-weight:500}
    .over{position:absolute;transform:translate(-50%,-100%);margin:0;background:rgba(255,255,255,.94);color:#123f42;font-size:15px;transition:top .9s ease}
    .plain .over{background:var(--secondary-background-color,#eee);color:var(--primary-text-color)}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    .off{filter:grayscale(1);opacity:.45}
    [data-e]{cursor:pointer}g[data-e]{outline:none}.tag:focus-visible{outline:2px solid #ffd95e;outline-offset:-4px;border-radius:10px}
    .sway{animation:sway 4.6s ease-in-out infinite alternate}
    .drop{opacity:0;animation:fall .95s cubic-bezier(.5,0,.9,.6) 3}
    @keyframes sway{from{transform:rotate(calc(var(--s,1deg)*-1))}to{transform:rotate(var(--s,1deg))}}
    @keyframes fall{0%{transform:translateY(-46px);opacity:0}18%{opacity:1}86%{opacity:1}100%{transform:translateY(0);opacity:0}}
    .still .sway,.still .drop{animation:none}
    @media (prefers-reduced-motion:reduce){.sway,.drop{animation:none}.over{transition:none}}
  `;
  const BODY = `<ha-card><div class="alert" id="alert" role="status" hidden></div><div class="alert" id="wet" role="status" hidden></div><div class="scene" id="scene"><svg id="art" aria-hidden="true"></svg><div class="hd" id="hd"></div><div class="tags" id="tags"></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
  const DROP = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 1.8C11 5.6 15.8 8.4 15.8 12.6A5.8 5.8 0 0 1 4.2 12.6C4.2 8.4 9 5.6 10 1.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 7.8v4M10 14.6v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const FULL = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 1.8C10.8 4.9 14.6 7.1 14.6 10.4A4.6 4.6 0 0 1 5.4 10.4C5.4 7.1 9.2 4.9 10 1.8Z" fill="currentColor"/><path d="M1.8 17.4q2.05-1.8 4.1 0t4.1 0t4.1 0t4.1 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const SMALL = `<svg viewBox="0 0 8 11" width="8" height="11" aria-hidden="true"><path d="M4 .4C4.6 3 7.4 4.6 7.4 7.2A3.4 3.4 0 0 1 .6 7.2C.6 4.6 3.4 3 4 .4Z" fill="#7cc4e2"/></svg>`;
  /* History goes back ten days in most homes, the hourly statistics much further */
  const RECENT = 10 * DAY, LONG = 60 * DAY;
  let cards = 0;

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaPlantCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["alert", "wet", "scene", "art", "hd", "tags", "msg"].map((k) => [k, root.getElementById(k)]));
      this._width = 0; this._shown = []; this._live = {}; this._poured = {}; this._pour = []; this._id = `mai-plant-sky-${++cards}`;
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      const plants = plantsOf(config);
      plants.forEach((p) => { check("plant", p.plant, Object.keys(KINDS)); check("place", p.place, Object.keys(PLACES)); check("mount", p.mount, Object.keys(MOUNTS)); });
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== ""));
      const ids = (l) => l.map((p) => p.entity).join(), old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, states: String(clean.states || DEFAULTS.states), name: config.name === null ? "" : config.name, texts: config.texts || {}, plants };
      if (old && ids(old.plants) !== ids(plants)) { this._shown = []; this._pour = []; this.forget(); }
      this._update();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      const ids = [...((this._config || {}).plants || []).map((p) => p.entity), "sun.sun"].filter(Boolean);
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 4, rows: "auto" }; }
    static getStubConfig(hass) { return { plants: findSensors(hass).slice(0, 3).map((entity) => ({ entity })) }; }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._timer = setInterval(() => this._update(), 5 * MIN);
      this._update();
    }
    disconnectedCallback() { if (this._ro) this._ro.disconnect(); cancelAnimationFrame(this._raf); this._raf = 0; clearTimeout(this._dry); clearInterval(this._timer); }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars) { return this._fill(this._raw(k), vars); }
    _fill(text, vars) { return String(text).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _percent(v) { return v === null ? "-" : `${Math.round(v)}%`; }
    _title() { const c = this._config; return String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim(); }

    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _time(ms) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: this._tz }).format(ms); }
    _day(ms, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: this._tz }).format(ms); }

    /* ---- Last watering ---- */
    /* previewNow lets a demo page fix the clock, forget() drops what was loaded from the history. The playground uses both. */
    _now() { return this.previewNow || Date.now(); }
    forget() { this._key = ""; this._hist = {}; this._old = {}; }
    /* Every new value goes at the end of the list, so a watering shows up without loading anything */
    _note() {
      const c = this._config, now = this._now();
      if (!c || !this._hass) return;
      for (const { entity } of c.plants) {
        const s = entity && this._hass.states[entity], v = s ? parseFloat(s.state) : NaN;
        if (Number.isNaN(v)) continue;
        const L = this._live[entity] || (this._live[entity] = []), t = Math.min(now, Date.parse(s.last_updated || "") || now), last = L[L.length - 1];
        if (!last || last.v !== v) L.push({ t: last ? Math.max(t, last.t + 1) : t, v });
        while (L.length > 2 && L[1].t < now - 6 * HOUR) L.shift();
      }
    }
    /* The history of the last days. For the plants that got no water in it, the hourly averages of two months. */
    async _load() {
      const c = this._config, h = this._hass, now = this._now(), ids = [...new Set(c.plants.map((p) => p.entity).filter((e) => e && h.states[e]))];
      if (c.watered === "none" || !h.callWS || !ids.length) return;
      const key = [ids, c.watering_rise, Math.floor(now / HOUR)].join();
      if (key === this._key) return;
      this._key = key;
      const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const list = (rows, t, v) => (rows || []).map((q) => ({ t: t(q), v: v(q) })).filter((q) => q.t && !Number.isNaN(q.v)).sort((a, b) => a.t - b.t);
      const hist = await soft(h.callWS({ type: "history/history_during_period", entity_ids: ids, start_time: iso(now - RECENT), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false }));
      if (key !== this._key) return;
      this._hist = Object.fromEntries(ids.map((id) => [id, list(hist && hist[id], (q) => (q.lu || q.lc) * 1000, (q) => parseFloat(q.s))]));
      this._update();
      const more = ids.filter((id) => !this._last(id));
      if (!more.length) return;
      const stats = await soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: more, period: "hour", start_time: iso(now - LONG), end_time: iso(now), types: ["mean"] }));
      if (key !== this._key || !stats) return;
      this._old = Object.fromEntries(more.map((id) => [id, list(stats[id], (q) => +q.start, (q) => (q.mean === null || q.mean === undefined ? NaN : +q.mean))]));
      this._update();
    }
    _rise() { return clamp(+this._config.watering_rise || DEFAULTS.watering_rise, 1, 100); }
    _last(id) {
      const H = (this._hist || {})[id] || [], end = H.length ? H[H.length - 1].t : 0, w = lastWatering([...H, ...(this._live[id] || []).filter((q) => q.t > end)], this._rise()) || lastWatering((this._old || {})[id] || [], this._rise());
      return w ? w.t : null;
    }
    /* "3 days ago", "5 hours ago", "just now" */
    _ago(t) {
      const now = this._now(), days = dayNumber(now, this._tz) - dayNumber(t, this._tz), say = (n, unit, o) => { const w = new Intl.RelativeTimeFormat(this._lang(), o).format(-n, unit); return w[0].toUpperCase() + w.slice(1); };
      if (now - t < HOUR) return this._raw("watered_now");
      return days < 1 ? say(Math.max(1, Math.floor((now - t) / HOUR)), "hour") : say(days, "day", days === 1 ? { numeric: "auto" } : undefined);
    }
    /* The line, or the two lines, under the name */
    _when(p) {
      const style = this._config.watered, L = this._L, t = p.watered;
      if (style === "none") return "";
      const box = (...l) => `<div class="when">${l.map((s, i) => `<i>${i ? "" : SMALL}${esc(s)}</i>`).join("")}</div>`;
      if (t === null) return box(this._raw("watered_unknown"));
      const two = (a, b) => (L.lines >= 2 ? box(a, b) : box(`${a}, ${b}`));
      if (style === "calendar") return `<div class="page"><i>${esc(this._day(t, { month: "short" }).replace(".", ""))}</i><em>${parts(t, this._tz).day}</em></div>`;
      if (style === "both") return two(this._ago(t), this._day(t));
      if (style === "date_time") return two(this._day(t), this._time(t));
      return box(style === "ago" ? this._ago(t) : style === "weekday" ? this._day(t, { weekday: "short", month: "short", day: "numeric" }) : this._day(t));
    }

    /* Everything known about each plant */
    _read() {
      const c = this._config, H = this._hass.states;
      return c.plants.map((p, i) => {
        const s = p.entity && H[p.entity], v = s ? parseFloat(s.state) : NaN, value = Number.isNaN(v) ? null : v, limits = limitsOf(c, p);
        const name = p.name || shortName((s && (s.attributes || {}).friendly_name) || p.entity || "?"), plant = p.plant || guess(`${name} ${p.entity || ""}`.replace(/_/g, " "));
        return { ...p, i, name, plant, ...homeOf(plant, p), value, limits, state: stateOf(value, limits, c.states), health: healthOf(value, limits, c.states), soak: soakOf(value, limits, c.states), watered: c.watered === "none" ? null : this._last(p.entity), wet: value !== null && value > limits.wet, dry: value !== null && value < limits.dry, urgent: value !== null && value < limits.dry / 2, seed: i + 1 };
      });
    }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      this._note();
      const c = this._config, $ = this._$, list = this._read(), none = !list.length;
      $.msg.hidden = !none; $.scene.hidden = none;
      if (none) { $.alert.hidden = $.wet.hidden = true; put($.msg, esc(this._raw("no_plants"))); return; }
      this._load();
      const known = list.filter((p) => p.value !== null), dry = list.filter((p) => p.dry), wet = list.filter((p) => p.wet), driest = known.reduce((a, p) => (!a || p.value - p.limits.dry < a.value - a.limits.dry ? p : a), null);
      const names = (l) => { try { return new Intl.ListFormat(this._lang(), { type: "conjunction" }).format(l.map((p) => p.name)); } catch { return l.map((p) => p.name).join(", "); } };
      const wettest = known.reduce((a, p) => (!a || p.value - p.limits.wet > a.value - a.limits.wet ? p : a), null);
      const vars = { count: dry.length, plants: names(dry.length ? dry : list), driest: driest ? driest.name : "-", wettest: wettest ? wettest.name : "-", value: driest ? this._percent(driest.value) : "-" };
      const flood = { ...vars, count: wet.length, plants: names(wet), value: wettest ? this._percent(wettest.value) : "-" };
      const bar = (node, icon, col, title, text) => { node.style.background = col.bg; node.style.color = col.ink; put(node, `<b>${icon}<i style="font-style:normal">${esc(title)}</i></b><span>${esc(text)}</span>`); };

      /* Banner */
      const show = c.alert && dry.length > 0;
      $.alert.hidden = !show;
      if (show) {
        const urgent = dry.some((p) => p.urgent), own = (dry.length === 1 && dry[0].message) || c.alert_message;
        bar($.alert, DROP, alertColors(c, urgent), this._tr(dry.length < 3 ? "alert_names" : "alert_count", vars), own ? this._fill(own, vars) : this._tr(urgent ? "alert_urgent" : "alert_dry", vars));
      }
      $.wet.hidden = !(c.alert_wet && wet.length);
      if (!$.wet.hidden) bar($.wet, FULL, wetColors(c), this._tr(wet.length < 3 ? "wet_names" : "wet_count", flood), c.alert_wet_message ? this._fill(c.alert_wet_message, flood) : this._tr("wet_message", flood));

      /* Summary */
      let title, detail;
      if (list.length === 1) { title = this._tr(`state_${list[0].state}`, { ...vars, plants: list[0].name }); detail = known.length ? this._tr("detail_one", vars) : this._raw("detail_none"); }
      else {
        title = !known.length ? this._raw("all_fine") : dry.length === list.length ? this._raw("thirsty_all") : dry.length ? this._tr(dry.length === 1 ? "thirsty_one" : "thirsty_many", vars) : wet.length ? this._tr(wet.length === 1 ? "soaked_one" : "soaked_many", flood) : this._raw(known.every((p) => p.state === "good" || p.state === "thriving") ? "all_happy" : "all_fine");
        detail = !known.length ? this._raw("detail_none") : wet.length && !dry.length ? this._tr("detail_wet", flood) : this._tr("detail_many", vars);
        if (!known.length) title = "-";
      }
      $.hd.hidden = !c.show_header;
      if (c.show_header) { const t = this._title(); put($.hd, `${t ? `<div class="sub">${esc(t)}</div>` : ""}<div class="big">${esc(title)}</div><div class="sub">${esc(detail)}</div>`); this._fit($.hd.querySelector(".big")); }

      /* Scene */
      const w = Math.max(160, this._width - 2), sun = this._hass.states["sun.sun"], night = !!sun && sun.state === "below_horizon", plain = c.look === "plain";
      const L = (this._L = layout({ width: w, head: c.show_header ? $.hd.offsetHeight || 87 : 10, plants: list, percent: c.percent, ground: c.ground, watered: c.watered }));
      $.scene.className = `scene${plain ? " plain" : ""}${c.motion === "still" ? " still" : ""}${L.slot < 82 ? " tight" : ""}`;
      $.scene.style.height = `${L.height}px`; $.scene.style.background = plain ? "transparent" : SKY[night ? "night" : "day"][0];
      $.art.setAttribute("width", w); $.art.setAttribute("height", L.height); $.art.setAttribute("viewBox", `0 0 ${w} ${L.height}`);
      const frame = [w, L.height, L.base, L.garden, night, plain, list.length].join();
      if (frame !== this._frame || !this._G) {
        this._frame = frame;
        $.art.innerHTML = `${plain ? "" : skySvg(L, night, this._id)}<g id="plants">${list.map((p) => `<g class="spot"></g>`).join("")}</g><g id="ground"></g><g id="water"></g>`;
        const q = (s) => $.art.querySelector(s);
        this._G = { spots: [...($.art.querySelectorAll ? $.art.querySelectorAll(".spot") : [])], ground: q("#ground"), water: q("#water") };
        this._drawn = [];
      }
      list.forEach((p, i) => {
        const g = this._G.spots[i];
        if (!g) return;
        g.setAttribute("transform", `translate(${n1(L.xs[i])} ${n1(surface(L, L.xs[i]) + (p.place === "ground" ? 1 : 2.5))}) scale(${n1(L.k * 100) / 100})`);
        g.setAttribute("class", `spot${p.value === null ? " off" : ""}`);
        if (g.dataset) g.dataset.e = p.entity || "";
      });

      /* Names and percentages */
      const over = c.percent === "above", col = (p) => { if (!p.dry && !p.wet) return ""; const a = p.wet ? wetColors(c) : alertColors(c, p.urgent); return ` style="background:${a.bg};color:${a.ink}"`; };
      put($.tags, list.map((p, i) => `<div class="tag" data-e="${esc(p.entity || "")}" role="button" tabindex="0" aria-label="${esc(`${p.name}, ${this._percent(p.value)}, ${this._tr(`state_${p.state}`, { ...vars, plants: p.name })}${p.watered ? `, ${this._tr("watered_on", { when: `${this._day(p.watered)}, ${this._time(p.watered)}` })}` : ""}`)}" title="${esc(p.name + (p.watered ? `. ${this._tr("watered_on", { when: `${this._day(p.watered)}, ${this._time(p.watered)}` })}` : ""))}" style="left:${n1(L.xs[i] - L.slot / 2)}px;width:${n1(L.slot)}px;height:${L.strip}px">${c.percent === "below" ? `<b${col(p)}>${esc(this._percent(p.value))}</b>` : ""}<span>${esc(p.name)}</span>${this._when(p)}</div>`).join("")
        + (over ? list.map((p, i) => `<div class="over" data-i="${i}"${col(p).replace('style="', `style="left:${n1(L.xs[i])}px;`) || ` style="left:${n1(L.xs[i])}px"`} aria-hidden="true">${esc(this._percent(p.value))}</div>`).join("") : ""));
      const find = (s) => ($.tags.querySelectorAll ? [...$.tags.querySelectorAll(s)] : []);
      this._over = over ? find(".over") : [];
      /* Long words in some languages get smaller letters and no drop in front */
      if (find(".when i").some((n) => n.scrollWidth > n.clientWidth)) $.scene.classList.add("tight");

      this._list = list;
      this._water();
      this._run();
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(18, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* Somebody is watering right now: a few drops on that plant */
    _water() {
      const now = Date.now(), c = this._config, L = this._L;
      this._list.forEach((p, i) => { const w = lastWatering(this._live[p.entity] || [], this._rise()); if (w && w.t !== this._poured[p.entity] && this._now() - w.end < MIN) { this._poured[p.entity] = w.t; this._pour[i] = now; } });
      if (c.motion === "still") return;
      const on = this._list.filter((p, i) => this._pour[i] && now - this._pour[i] < 3400), key = on.map((p) => `${p.i}:${this._pour[p.i]}`).join();
      if (key === this._raining) return;
      this._raining = key;
      put(this._G.water, on.map((p) => { const x = L.xs[p.i], y = surface(L, x) - (PLACES[p.place].h + mountOf(p).lift) * L.k - 6; return Array.from({ length: 9 }, (_, j) => { const dx = (hash(j + p.i * 7) - 0.5) * 66 * L.k, dy = -hash(j + 40) * 44 * L.k, r = 2.1 + hash(j + 9) * 1.2; return `<g transform="translate(${n1(x + dx)} ${n1(y + dy)})"><path class="drop" style="animation-delay:${n1(hash(j + 3) * 9) / 10}s" d="M0 ${n1(-r * 2.7)}C${n1(r * 0.3)} ${n1(-r * 1.5)} ${n1(r)} ${n1(-r * 0.75)} ${n1(r)} 0A${n1(r)} ${n1(r)} 0 0 1 ${n1(-r)} 0C${n1(-r)} ${n1(-r * 0.75)} ${n1(-r * 0.3)} ${n1(-r * 1.5)} 0 ${n1(-r * 2.7)}Z" fill="${c.look === "plain" ? "#4aa9d6" : "#e4f8fc"}"/></g>`; }).join(""); }).join(""));
      clearTimeout(this._dry);
      if (on.length) this._dry = setTimeout(() => { this._raining = ""; if (this._G) put(this._G.water, ""); }, 4200);
    }

    _still() { return this._config.motion === "still" || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion:reduce)").matches); }
    /* Plants move from the old state to the new one in about a second, then the drawing rests */
    _run() {
      const goal = this._list.map((p) => ({ h: p.health, m: p.value === null ? 0.4 : clamp(p.value / 100), w: p.soak }));
      if (this._shown.length !== goal.length) this._shown = goal.map((g) => ({ ...g }));
      if (this._still()) this._shown = goal.map((g) => ({ ...g }));
      this._goal = goal;
      this._start = this._shown.map((g) => ({ ...g })); this._t0 = 0;
      this._paint();
      if (this._raf || !this._moving()) return;
      const step = (ts) => {
        this._raf = 0;
        if (!this.isConnected) return;
        if (!this._t0) this._t0 = ts;
        const k = ease((ts - this._t0) / 1100);
        this._shown = this._goal.map((g, i) => ({ h: lerp(this._start[i].h, g.h, k), m: lerp(this._start[i].m, g.m, k), w: lerp(this._start[i].w, g.w, k) }));
        this._paint();
        if (this._moving()) this._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    }
    _moving() { return this._goal.some((g, i) => Math.abs(g.h - this._shown[i].h) > 0.001 || Math.abs(g.m - this._shown[i].m) > 0.001 || Math.abs(g.w - this._shown[i].w) > 0.001); }

    _paint() {
      const L = this._L, G = this._G, list = this._list, S = this._shown;
      list.forEach((p, i) => {
        const key = [p.plant, p.place, p.mount, L.rail, p.color, p.pot_color, n1(S[i].h * 100), n1(S[i].m * 100), n1(S[i].w * 100)].join();
        if (this._drawn[i] && this._drawn[i].key === key) return;
        const d = drawPlant({ plant: p.plant, place: p.place, mount: p.mount, rail: L.rail, health: S[i].h, soak: S[i].w, moisture: S[i].m, color: p.color, pot_color: p.pot_color, seed: p.seed, flip: i > 0 && (i % 2 === 1 || i === list.length - 1) });
        this._drawn[i] = { key, top: d.top };
        if (G.spots[i]) { G.spots[i].innerHTML = d.svg; if (G.spots[i].style.setProperty) { G.spots[i].style.setProperty("--s", `${n1(lerp(3, 11, S[i].h)) / 10}deg`); } const s = G.spots[i].querySelector && G.spots[i].querySelector(".sway"); if (s && s.style) s.style.animationDelay = `${-1.3 * i}s`; }
      });
      const key = S.map((s) => n1(s.m * 100) + ":" + n1(s.h * 20) + ":" + n1(s.w * 50)).join() + this._frame + list.map((p) => p.place).join();
      if (key !== this._soil) { this._soil = key; put(G.ground, groundSvg(L, list.map((p, i) => ({ place: p.place, x: L.xs[i], m: S[i].m, h: S[i].h, w: S[i].w, seed: p.seed })))); }
      this._over.forEach((n, i) => { n.style.top = `${n1(surface(L, L.xs[i]) + this._drawn[i].top * L.k - 5)}px`; });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor: a list of plants, and Home Assistant's own forms     */
  /* ------------------------------------------------------------------ */
  const labelsOf = (E, prefix, list) => list.map((value) => ({ value, label: E[prefix + value] }));
  const select = (name, options) => ({ name, selector: { select: { mode: "dropdown", options } } });
  /* Colors: a menu with names, and a color picker for any other color */
  const MENUS = { color: FLOWER_COLORS, pot_color: POT_COLORS, alert_color: ["level", "red", "orange", "blue", "purple"], alert_wet_color: ["blue", "indigo", "purple", "orange", "red"] };
  const isOther = (k, v) => v !== undefined && v !== null && v !== "" && !MENUS[k].includes(v);
  const colorField = (E, k, v) => [select(k, [...MENUS[k], "custom"].map((c) => ({ value: c, label: E[c === "level" ? "level" : k === "alert_color" && c === "red" ? "red" : `c_${c}`] }))), ...(isOther(k, v) ? [{ name: `${k}_rgb`, selector: { color_rgb: {} } }] : [])];
  /* What the form shows for a config, and back */
  function toForm(data) { const out = { ...data }; for (const k of Object.keys(MENUS)) if (isOther(k, data[k])) { out[k] = "custom"; out[`${k}_rgb`] = hex(toHexColor(data[k], COLORS.blue)); } return out; }
  function fromForm(value) { const out = { ...value }; for (const k of Object.keys(MENUS)) { if (out[k] === "custom") out[k] = toHexColor(out[`${k}_rgb`] || COLORS.blue); delete out[`${k}_rgb`]; } return out; }
  const number = (name) => ({ name, selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } });

  function plantSchema(E, p, kind, small = false) {
    const has = KINDS[p.plant || kind] || KINDS.leafy, home = homeOf(p.plant || kind, p), flowers = [...Object.keys(KINDS)];
    return [
      { name: "entity", required: true, selector: { entity: { filter: [{ domain: "sensor" }] } } },
      { name: "name", selector: { text: {} } },
      { type: "grid", name: "", schema: [
        select("plant", [{ value: "auto", label: `${E._auto_kind}: ${E[`k_${kind}`]}` }, ...labelsOf(E, "k_", flowers)]), ...(small && has.trail ? [] : [select("place", labelsOf(E, "p_", Object.keys(PLACES)))]),
        ...(home.place !== "ground" && !small ? [select("mount", labelsOf(E, "m_", Object.keys(MOUNTS)))] : []),
        ...(has.color ? colorField(E, "color", p.color) : []), ...(home.place !== "ground" ? colorField(E, "pot_color", p.pot_color) : []),
      ] },
      { type: "expandable", title: E._own, icon: "mdi:water-percent", schema: [{ type: "grid", name: "", schema: [number("dry_below"), number("thriving_above"), number("too_wet_above")] }] },
      ...(small ? [] : [{ name: "message", selector: { text: {} } }]),
    ];
  }
  const topSchema = () => [{ name: "name", selector: { text: {} } }, { name: "show_header", selector: { boolean: {} } }];
  function editorSchema(E, c = {}) {
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { type: "expandable", title: E._limits, icon: "mdi:water-percent", schema: [{ type: "grid", name: "", schema: [number("dry_below"), number("thriving_above"), number("too_wet_above")] }] },
      { type: "expandable", title: E._watered, icon: "mdi:watering-can-outline", schema: [select("watered", labelsOf(E, "w_", OPTIONS.watered)), { name: "watering_rise", selector: { number: { min: 2, max: 50, step: 1, mode: "slider" } } }] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [{ name: "alert", selector: { boolean: {} } }, { name: "alert_message", selector: { text: {} } }, ...colorField(E, "alert_color", c.alert_color),
        { name: "alert_wet", selector: { boolean: {} } }, { name: "alert_wet_message", selector: { text: {} } }, ...colorField(E, "alert_wet_color", c.alert_wet_color)] },
      { type: "expandable", title: E._look, icon: "mdi:flower-tulip-outline", schema: [{ type: "grid", name: "", schema: [
        select("states", labelsOf(E, "s_", OPTIONS.states)), select("percent", OPTIONS.percent.map((v) => ({ value: v, label: E[v] }))), select("look", OPTIONS.look.map((v) => ({ value: v, label: E[v] }))), select("ground", labelsOf(E, "g_", OPTIONS.ground)),
        select("motion", OPTIONS.motion.map((v) => ({ value: v, label: E[v === "still" ? "still" : "full"] }))), select("language", LANGUAGES.map((v) => ({ value: v, label: v === "auto" ? E.auto : languageName(v) }))),
      ] }] },
      forecastForm(E),
      texts("alert", "mdi:message-alert-outline"), texts("title", "mdi:format-title"), texts("state", "mdi:sprout-outline"), texts("watered", "mdi:watering-can-outline"),
    ];
  }

  /* One plant from the form: what it would get anyway stays out, and a new plant doesn't keep the old one's home */
  function plantFrom(v, old, kind) {
    const q = { ...v }, name = (p) => (p.plant && p.plant !== "auto" ? p.plant : kind), was = homeOf(name(old), old), first = homeOf(name(old));
    if (name(q) !== name(old)) { if (q.place === was.place && was.place === first.place) delete q.place; if (q.mount === was.mount && was.mount === homeOf(name(old), { place: was.place }).mount) delete q.mount; }
    if (q.mount && q.mount === homeOf(name(q), { place: q.place }).mount) delete q.mount;
    if (q.place && q.place === homeOf(name(q), { mount: q.mount }).place) delete q.place;
    if (homeOf(name(q), q).place === "ground") { delete q.mount; delete q.pot_color; }
    /* A plant that hangs only by its name gets its kind written down, so its own settings always fit it */
    if (KINDS[kind].trail && name(q) === kind && (q.place === "ground" || q.pot_color)) q.plant = kind;
    return q;
  }
  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined));
    const { plants, ...rest } = value, config = keep({ ...rest, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    for (const [k, v] of Object.entries(DEFAULTS)) if (String(config[k]) === String(v)) delete config[k];
    const list = (plants || []).map((p) => { const q = keep(p); if (q.plant === "auto") delete q.plant; const hangs = KINDS[q.plant || guess(`${q.name || ""} ${q.entity || ""}`.replace(/_/g, " "))].trail; if (q.place === "ground" && !hangs) delete q.place; if (!q.place && !q.mount && !hangs) delete q.pot_color; return q; });
    /* Type first, then the plants, then the rest */
    const { type, name, ...others } = config;
    return { ...(type ? { type } : {}), ...(name !== undefined ? { name } : {}), plants: list, ...others };
  }

  const LIST_CSS = `
    :host{display:block;margin:22px 0 20px}
    .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;font-weight:500;font-size:16px}.h span{font-weight:400;font-size:14px;color:var(--secondary-text-color)}
    details{border:1px solid var(--divider-color,#ddd);border-radius:12px;margin-bottom:8px;overflow:hidden}
    summary{display:flex;align-items:center;gap:10px;padding:4px 8px 4px 12px;min-height:56px;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}
    summary svg.mini{width:44px;height:48px;flex:none}summary div{flex:1;min-width:0;line-height:1.35}summary b,summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}summary b{font-weight:500}summary small{color:var(--secondary-text-color);font-size:13px}
    summary button{width:40px;height:40px;border:0;border-radius:20px;background:none;color:var(--secondary-text-color);cursor:pointer;padding:9px;flex:none}summary button~button{margin-left:-8px}summary button:hover{background:var(--secondary-background-color,#eee)}summary button[disabled]{opacity:.25;pointer-events:none}
    summary:focus-visible,summary button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}
    details>ha-form{display:block;padding:4px 12px 14px}.full{font-size:14px;line-height:1.45;color:var(--secondary-text-color);margin:4px 0 0}
  `;
  const ICON = { up: "M11 17V5M5.5 10.5L11 5l5.5 5.5", down: "M11 5v12M5.5 11.5L11 17l5.5-5.5", remove: "M4 6h14M9 6V4h4v2M6 6l1 12h8l1-12M9.5 9.5v5.5M12.5 9.5v5.5" };

  function formIn(host, changed) {
    const f = document.createElement("ha-form");
    f.addEventListener("value-changed", (e) => { e.stopPropagation(); changed(fromForm(e.detail.value)); });
    host.append(f);
    return f;
  }
  /* The plants as a list: open one to change it, move it up or down, or take it out. Landscape and Dial have the same list in their settings. */
  class PlantList {
    /* max: how many there can be. changed(plants): somebody did something with the list. small: the pictures have no shelves, cords and messages, so there is nothing to set. */
    constructor(host, max, changed, small = false) { Object.assign(this, { root: host.attachShadow({ mode: "open" }), max, changed, small, plants: [], count: -1, open: -1 }); }
    _send(plants, open = this.open) { this.open = open; this.changed(plants); }

    show(hass, plants) {
      const { root, max, small } = this, ui = languageOf(hass.language), E = (this.E = EDITOR[ui]), $ = (s) => root.querySelector(s); this.plants = plants;
      if (this.ui !== ui) {
        this.ui = ui; this.count = -1;
        root.innerHTML = `<style>${LIST_CSS}</style><div class="h"><div>${esc(E._plants)}</div><span></span></div><div class="list"></div><div class="add"></div><p class="full" hidden>${esc(E._full.replace("{n}", max))}</p>`;
      }
      /* The rows are made again only when a plant is added, moved or removed */
      if (this.count !== plants.length || this.again) {
        this.count = plants.length; this.again = false; $(".list").innerHTML = "";
        /* A new, empty field for the next plant */
        $(".add").innerHTML = "";
        this.add = formIn($(".add"), (v) => { if (v.add && this.plants.length < max) this._send([...this.plants, { entity: v.add }], this.plants.length); });
        this.add.computeLabel = () => this.E._add; this.add.schema = [{ name: "add", selector: { entity: { filter: [{ domain: "sensor" }] } } }]; this.add.data = {};
        this.rows = plants.map((_, i) => {
          const d = document.createElement("details"), b = (k, off) => `<button type="button" data-do="${k}" aria-label="${esc(E[`_${k}`])}" title="${esc(E[`_${k}`])}"${off ? " disabled" : ""}><svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg></button>`;
          d.open = this.open === i;
          d.innerHTML = `<summary><svg class="mini" viewBox="-60 -128 120 132" aria-hidden="true"></svg><div><b></b><small></small></div>${b("up", i === 0)}${b("down", i === plants.length - 1)}${b("remove")}</summary>`;
          d.addEventListener("click", (e) => {
            const n = e.target.closest && e.target.closest("[data-do]");
            if (!n) return;
            e.preventDefault(); e.stopPropagation();
            const next = [...this.plants], to = { up: i - 1, down: i + 1 }[n.dataset.do], [p] = next.splice(i, 1);
            if (to !== undefined) next.splice(to, 0, p);
            this.again = true; this._send(next, -1);
          });
          $(".list").append(d);
          const form = formIn(d, (v) => { const next = [...this.plants]; if (!v.entity) return; next[i] = plantFrom(v, next[i], this.rows[i].kind); this._send(next); });
          form.computeLabel = (s) => (s.name === "name" ? this.E.plant_name : /_rgb$/.test(s.name || "") ? this.E._pick : this.E[s.name] || s.title || s.name);
          return { d, form };
        });
      }
      plants.forEach((p, i) => {
        const r = this.rows[i], s = hass.states[p.entity], auto = shortName((s && (s.attributes || {}).friendly_name) || p.entity || "?"), name = p.name || auto, kind = guess(`${name} ${p.entity || ""}`.replace(/_/g, " ")), v = s ? parseFloat(s.state) : NaN, home = homeOf(p.plant || kind, p);
        r.kind = kind;
        r.d.querySelector("b").textContent = name;
        r.d.querySelector("small").textContent = [Number.isNaN(v) ? "-" : `${Math.round(v)}%`, E[`k_${p.plant || kind}`], E[`p_${small && (KINDS[p.plant || kind] || {}).trail ? "tall" : home.place}`], ...(small || home.mount === "none" ? [] : [E[`m_${home.mount}`]])].join(", ");
        const key = [p.plant || kind, home.place, p.color, p.pot_color].join(), form = [p.plant || kind, home.place, isOther("color", p.color), isOther("pot_color", p.pot_color), kind].join();
        if (r.key !== key) { r.key = key; r.d.querySelector(".mini").innerHTML = drawPlant({ plant: p.plant || kind, place: home.place === "tall" ? "ceramic" : home.place, health: 1, moisture: 0.6, color: p.color, pot_color: p.pot_color }).svg; }
        if (r.shape !== form) { r.shape = form; r.form.schema = plantSchema(E, p, kind, small); }
        r.form.hass = hass; r.form.data = { ...toForm(p), name: p.name || "", plant: p.plant || "auto", ...home };
      });
      $(".h span").textContent = `${plants.length} / ${max}`;
      $(".full").hidden = plants.length < max; $(".add").hidden = plants.length >= max; this.add.hass = hass;
    }
  }

  class MaiHaPlantCardEditor extends HTMLElement {
    setConfig(config) { this._config = { ...config, plants: plantsOf(config) }; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _send(config) {
      this._config = tidy(config);
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      this._render();
    }
    _label(s) { const E = this._E, X = TEXTS[this._ui]; return /_rgb$/.test(s.name || "") ? E._pick : X[s.name] ? s.name.replace(/_/g, " ") : E[s.name] || s.title || s.name; }
    _help(s) { const X = TEXTS[this._ui]; return X[s.name] ? `${this._E._default}: ${X[s.name]}` : undefined; }

    _render() {
      if (!this._config || !this._hass) return;
      const ui = languageOf(this._hass.language), c = this._config;
      if (this._ui !== ui) {
        this._ui = ui; this._E = EDITOR[ui];
        this.innerHTML = `<div class="top"></div><div class="plants"></div><div class="rest"></div>`;
        const $ = (s) => this.querySelector(s);
        this._top = formIn($(".top"), (v) => { const name = v.name || ""; const next = { ...this._config, ...v, name }; if (name === this._place()) delete next.name; this._send(next); });
        this._plants = new PlantList($(".plants"), MAX, (plants) => this._send({ ...this._config, plants }));
        this._rest = formIn($(".rest"), (v) => { const next = { ...this._config, ...v }; for (const k of ["alert_message", "alert_wet_message"]) if (!(k in v)) delete next[k]; this._send(next); });
        const say = (f) => { f.computeLabel = (s) => this._label(s); f.computeHelper = (s) => this._help(s); };
        [this._top, this._rest].forEach(say);
        this._top.schema = topSchema(); this._colors = "";
      }
      this._plants.show(this._hass, c.plants);
      const data = { ...DEFAULTS, ...c };
      this._top.hass = this._rest.hass = this._hass;
      this._top.data = { name: c.name === undefined ? this._place() : c.name || "", show_header: data.show_header };
      const { plants: _p, name: _n, show_header: _s, type: _t, ...rest } = data;
      const colors = `${isOther("alert_color", c.alert_color)} ${isOther("alert_wet_color", c.alert_wet_color)}`;
      if (colors !== this._colors) { this._colors = colors; this._rest.schema = editorSchema(this._E, c); }
      this._rest.data = { ...toForm(rest), states: String(rest.states), texts: rest.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a moisture sensor */
  function suggestion(hass, id) {
    const s = hass.states[id];
    return s && isSoil(s) ? { config: { type: `custom:${TAG}`, ...withWeather(hass, { plants: [{ entity: id }] }) } } : null;
  }

  MaiHaPlantCard.lib = LIB.plant = { CARD, MAX, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, DEFAULTS, KINDS, PLACES, MOUNTS, homeOf, plantFrom, COLORS, FLOWER_COLORS, POT_COLORS, HEALTH, stateOf, healthOf, soakOf, limitsOf, lastWatering, guess, shortName, isSoil, findSensors, plantsOf, alertColors, layout, damp, surface, drawPlant, puddle, inkOn, toHexColor, editorSchema, plantSchema, topSchema, toForm, fromForm, tidy, PlantList, suggestion };

  if (!customElements.get(TAG)) {
    /* The line about frost and rain, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, turning(MaiHaPlantCard, "plants", { floor: (card) => (card._L ? (card._L.garden ? "#3b2418" : "#123f42") : "") }));
    customElements.define(`${TAG}-editor`, signed(MaiHaPlantCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/plant/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}

{
/*
 * Shared by the weather cards: wind, temperature, humidity, pressure and feels like.
 * build.mjs puts this file and those cards in one block, so these names stay private to them.
 *
 * Testing project, built with AI. See the README.
 */
const MIN = 6e4, HOUR = 36e5, DAY = 864e5, TAU = Math.PI * 2, RAD = Math.PI / 180;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
const n1 = (v) => Math.round(v * 10) / 10, known = (v) => v !== null && v !== undefined && !Number.isNaN(v);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
const rgba = (c, a) => `rgba(${hex(c).join(",")},${Math.round(clamp(a) * 1000) / 1000})`;

/* White or near-black, whichever reads better on a hex color */
function inkOn(color) {
  const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
}
/* Any CSS color as hex. Unknown colors become the fallback. */
function toHexColor(color, fallback = "#cf3a3a") {
  if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (typeof document === "undefined") return fallback;
  const g = document.createElement("canvas").getContext("2d");
  g.fillStyle = "#010203"; g.fillStyle = color;
  return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
}
/* A color from a list of [value, color] */
function scale(stops, v) {
  if (v <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) if (v <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  return stops[stops.length - 1][1];
}

/* ---- Time in the Home Assistant time zone ---- */
const FORMATS = {};
function parts(ms, tz) {
  const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
  return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
}
/* Clock time to milliseconds. Days are allowed to run over: day 0 is the last day of the month before. */
function wallTime(y, m, d, h, tz) {
  const guess = Date.UTC(y, m - 1, d, h), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; };
  const once = guess - off(guess);
  return guess - off(once);
}
/* Does this language write 10 PM or 22? Asked once per language. */
const TWELVE = new Map();
const twelve = (lang) => {
  if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
  return TWELVE.get(lang);
};
const dayStart = (ms, tz, add = 0) => { const p = parts(ms, tz); return wallTime(p.year, p.month, p.day + add, 0, tz); };

/* ---- The sun: height above the horizon and compass direction, in degrees ---- */
function sunAt(ms, lat, lon) {
  const d = ms / DAY - 10957.5, g = (357.529 + 0.98560028 * d) * RAD, q = 280.459 + 0.98564736 * d, l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = (23.439 - 3.6e-7 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), h = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * RAD - ra, f = lat * RAD;
  return { height: Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h)) / RAD, azimuth: (((Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(h)) / RAD) % 360) + 360) % 360 };
}
/* Sky colors by the height of the sun, the same as on the sun card: height, top, horizon */
const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"], [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
const skyAt = (height) => [1, 2].map((i) => scale(SKY.map((s) => [s[0], s[i]]), height));
const groundOf = (top) => mix(top, "#060d1a", 0.52);
/* The color a weather card ends with. In the plain look, or without its picture, that is the color of the theme. */
const floorOf = ({ _config: c, _view: v }) => (v && c.look !== "plain" ? groundOf(v.sky[0]) : "");

/* ------------------------------------------------------------------ */
/* Units. Inside the cards everything is °C, m/s, hPa, percent.        */
/* ------------------------------------------------------------------ */
const SPEED = { "m/s": 1, "km/h": 3.6, mph: 2.236936, kn: 1.943844, "ft/s": 3.28084 };
const PRESSURE = { hPa: 1, mbar: 1, Pa: 100, kPa: 0.1, mmHg: 0.750062, inHg: 0.02953, psi: 0.0145038 };
const BASE = {
  temp: (v, u) => (/F/.test(u) ? (v - 32) / 1.8 : /K/.test(u) ? v - 273.15 : v),
  speed: (v, u) => v / (SPEED[u] || (/^kt/i.test(u) ? SPEED.kn : /^km/i.test(u) ? 3.6 : /^mi|mph/i.test(u) ? SPEED.mph : 1)),
  pressure: (v, u) => v / (PRESSURE[u] || 1),
  deficit: (v, u) => v / (PRESSURE[u] || PRESSURE.kPa),
  plain: (v) => v,
};

/* ------------------------------------------------------------------ */
/* Air                                                                 */
/* ------------------------------------------------------------------ */
/* Water in the air as pressure, in hPa */
const vapor = (t, rh) => (rh / 100) * 6.105 * Math.exp((17.27 * t) / (237.7 + t));
const dewPoint = (t, rh) => { const k = Math.log(clamp(rh, 1, 100) / 100) + (17.27 * t) / (237.7 + t); return (237.7 * k) / (17.27 - k); };
/* Wet bulb temperature, Stull 2011 */
const wetBulb = (t, rh) => t * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(t + rh) - Math.atan(rh - 1.676331) + 0.00391838 * rh ** 1.5 * Math.atan(0.023101 * rh) - 4.686035;

/* Colors for a temperature, from hard frost to a heat wave */
const HEAT = [[-15, "#8a7bf2"], [-6, "#6b97f5"], [0, "#6cbcf6"], [6, "#79d6e4"], [12, "#97e0b4"], [17, "#d3e27f"], [22, "#ffd95e"], [27, "#ffb648"], [32, "#ff873f"], [37, "#f2553c"], [44, "#c23262"]];
const heat = (t) => scale(HEAT, t);

/* ------------------------------------------------------------------ */
/* Lists of readings { t, v, lo, hi }, oldest first                    */
/* ------------------------------------------------------------------ */
/* Averages in n equal slots between a and b. Gaps up to an hour are bridged, longer ones stay null. */
function slots(list, a, b, n, key = "v") {
  const size = (b - a) / n, sum = new Array(n).fill(0), count = new Array(n).fill(0);
  for (const q of list) {
    if (q.t < a || q.t > b || !known(q.v)) continue;
    const i = Math.min(n - 1, Math.floor((q.t - a) / size));
    sum[i] += known(q[key]) ? q[key] : q.v; count[i]++;
  }
  const out = sum.map((s, i) => (count[i] ? s / count[i] : null)), reach = Math.max(2, Math.round(HOUR / size));
  let last = -1;
  out.forEach((v, i) => {
    if (v === null) return;
    if (last >= 0 && i - last > 1 && i - last <= reach) for (let k = last + 1; k < i; k++) out[k] = lerp(out[last], v, (k - last) / (i - last));
    last = i;
  });
  return out;
}
/* The reading closest to a moment, or null when there is none within reach */
function around(list, t, reach = 25 * MIN) {
  const near = list.filter((q) => known(q.v) && Math.abs(q.t - t) <= Math.min(reach, 10 * MIN));
  if (near.length) return near.reduce((s, q) => s + q.v, 0) / near.length;
  let best = null;
  for (const q of list) if (known(q.v) && Math.abs(q.t - t) <= reach && (!best || Math.abs(q.t - t) < Math.abs(best.t - t))) best = q;
  return best ? best.v : null;
}
/* Lowest, highest and average between two moments */
function range(list, a, b) {
  let min = null, max = null, sum = 0, n = 0;
  for (const q of list) {
    if (q.t < a || q.t > b || !known(q.v)) continue;
    const lo = known(q.lo) ? q.lo : q.v, hi = known(q.hi) ? q.hi : q.v;
    if (!min || lo < min.v) min = { v: lo, t: q.t };
    if (!max || hi >= max.v) max = { v: hi, t: q.t };
    sum += q.v; n++;
  }
  return n ? { min, max, mean: sum / n } : null;
}

/* ------------------------------------------------------------------ */
/* Finding sensors: by kind and name, one device at a time             */
/* ------------------------------------------------------------------ */
const nameOf = (s) => `${s.entity_id.split(".")[1] || ""} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
function fits(s, w) {
  const a = s.attributes || {}, text = nameOf(s);
  if (w.no && w.no.test(text)) return 0;
  const kind = w.kind.includes(a.device_class), said = w.yes.test(text);
  if (w.must ? !said : !kind && !said) return 0;
  if (w.unit && !w.unit.test(a.unit_of_measurement || "")) return 0;
  return 1 + (kind ? 2 : 0) + (said ? 3 : 0) + (w.best && w.best.test(text) ? 2 : 0);
}
function discover(hass, wanted, near) {
  const all = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("sensor.")), device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || "", groups = {};
  for (const s of all) (groups[device(s)] = groups[device(s)] || []).push(s);
  const best = (list, w, taken) => list.filter((s) => !taken.includes(s.entity_id)).map((s) => [fits(s, w), s.entity_id]).filter(([k]) => k).sort((a, b) => b[0] - a[0] || a[1].length - b[1].length)[0];
  const pick = (list, out = {}) => { for (const [key, w] of Object.entries(wanted)) if (!out[key]) { const f = best(list, w, Object.values(out)); if (f) out[key] = f[1]; } return out; };
  const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near));
  const lists = (own.length ? own : Object.values(groups)).map((l) => pick(l)), weight = (o) => Object.keys(o).reduce((n, k) => n + (wanted[k].main ? 10 : 1), 0);
  const first = lists.sort((a, b) => weight(b) - weight(a))[0] || {};
  /* A sensor of its own, like a black globe, may sit on another device */
  return Object.keys(first).length ? pick(all, first) : {};
}

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */
/* A soft line through points [x, y]. With `on` it continues the current path. */
function curve(g, p, on) {
  if (on) g.lineTo(p[0][0], p[0][1]); else g.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
  if (p.length > 1) g.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
}
/* A row of values as pieces of points, split where nothing is known */
function pieces(values, X, Y) {
  const out = []; let now = null;
  values.forEach((v, i) => { if (v === null) { now = null; return; } if (!now) out.push((now = [])); now.push([X(i), Y(v)]); });
  return out.filter((p) => p.length > 1);
}
function fillUnder(g, list, base) {
  for (const p of list) { g.beginPath(); g.moveTo(p[0][0], base); curve(g, p, true); g.lineTo(p[p.length - 1][0], base); g.closePath(); g.fill(); }
}
function stroke(g, list, color, width, dash) {
  g.strokeStyle = color; g.lineWidth = width; g.lineJoin = g.lineCap = "round"; g.setLineDash(dash || []);
  for (const p of list) { g.beginPath(); curve(g, p); g.stroke(); }
  g.setLineDash([]);
}
function paintSky(g, w, h, [top, low]) {
  const s = g.createLinearGradient(0, 0, 0, h);
  s.addColorStop(0, top); s.addColorStop(0.3, mix(top, low, 0.16)); s.addColorStop(1, low);
  g.fillStyle = s; g.fillRect(0, 0, w, h);
}
function stars(g, w, h, alpha, t = 0) {
  if (alpha <= 0.02) return;
  for (let i = 0; i < 38; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.round(alpha * (0.25 + 0.55 * hash(i + 90)) * (0.82 + 0.18 * Math.sin(t * (0.4 + hash(i)) + i)) * 1000) / 1000})`;
    g.beginPath(); g.arc(hash(i) * w, hash(i + 40) * h, 0.6 + hash(i + 70) * 0.8, 0, TAU); g.fill();
  }
}
const dot = (g, x, y, r, color, ring) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (ring) { g.strokeStyle = ring; g.lineWidth = 2; g.stroke(); } };

/* ------------------------------------------------------------------ */
/* Page of a card                                                      */
/* ------------------------------------------------------------------ */
const CSS = `
  :host{display:block;font-family:var(--elements-font,inherit)}
  [hidden]{display:none!important}
  ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
  .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
  .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
  .alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .scene{position:relative;overflow:hidden;color:#fff}.scene.plain{color:var(--primary-text-color)}
  canvas{position:absolute;left:0;top:0;display:block}
  .hd{position:relative;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0;z-index:1}
  .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
  .sub{font-size:13px;line-height:19px}.hd .sub{opacity:.93}
  .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
  .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
  .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px}
  .fields div{font-size:15px;font-weight:500;line-height:21px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .fields span{display:block;font-size:12px;font-weight:400;line-height:17px;overflow:hidden;text-overflow:ellipsis}
  .fields.tight{grid-template-columns:repeat(3,minmax(0,auto));justify-content:space-between}
  .fields.tight div{overflow:hidden;text-overflow:ellipsis}
  .fields.small div{font-size:14px}
  .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
  #press{grid-template-columns:auto 1fr auto;gap:0}
  .scene>.fields{position:absolute;left:16px;right:16px;bottom:16px;z-index:1}.scene .fields span{opacity:.88}
  .fields i{display:inline-block;width:14px;height:0;border-top:3px solid;border-radius:2px;margin-right:6px;vertical-align:3px}
  .over span{position:absolute;font-size:12px;line-height:17px;white-space:nowrap;font-variant-numeric:tabular-nums}
  .over .here{font-size:21px;line-height:24px;margin-top:-12px;font-weight:500;letter-spacing:-.01em}.over .here.long{font-size:17px}
  .over .mid{transform:translateX(-50%)}.over .end{transform:translateX(-100%)}.over .up{margin-top:-9px}.over .on{font-weight:500}.over .dim{opacity:.72}
  .over .pill{background:rgba(6,16,32,.5);border-radius:5px;padding:0 6px}.plain .over .pill{background:var(--card-background-color,#fff);padding:0 4px 0 0;color:var(--secondary-text-color)}
  .plain .over .dim,.plain .fields span{opacity:1;color:var(--secondary-text-color)}
  section{padding:12px 16px 14px}
  .line{display:flex;justify-content:space-between;gap:12px;font-size:13px;line-height:19px;color:var(--secondary-text-color)}.line b{font-weight:500;color:var(--primary-text-color)}
  .msg{padding:16px;font-size:14px;line-height:1.45}
  [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
`;
const BODY = `<ha-card><div class="alert" id="alert" hidden></div><div class="scene" id="scene"><canvas></canvas><div class="hd" id="hd"></div><div class="over" id="over" aria-hidden="true"></div><div class="fields" id="fields"></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
const WARNING = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>';
const ALARM = { yellow: ["#f4c430", "#3d2c00"], orange: ["#f08a3c", "#3f1a00"], red: ["#cf3a3a", "#ffffff"], purple: ["#7e4fc0", "#ffffff"], blue: ["#2f74b5", "#ffffff"] };

const MOTIONS = ["full", "calm", "still"];
/* Forms and hand-written YAML may send "24" where the list of options has 24 */
const asListed = (list, v) => { const one = (x) => { const k = (list || []).find((o) => String(o) === String(x)); return k === undefined ? x : k; }; return Array.isArray(v) ? v.map(one) : one(v); };

/* ------------------------------------------------------------------ */
/* The card every weather card starts from.                            */
/* A card brings its `spec` and these methods:                         */
/*   want(now, tz)   which history it needs                            */
/*   model(now, tz)  every number and word, null without its sensors   */
/*   plan(m)         height of the scene and the labels on it          */
/*   draw(g, v, dt)  one picture of the scene                          */
/* ------------------------------------------------------------------ */
class WeatherCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style>${BODY}`;
    this._$ = Object.fromEntries(["alert", "scene", "hd", "over", "fields", "msg"].map((k) => [k, root.getElementById(k)]));
    this._$.canvas = root.querySelector("canvas"); this._$.card = root.querySelector("ha-card");
    this._width = 0; this._seen = true; this._clock = 0; this.forget();
    this._forecast = new Forecast(() => this._update());
    const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
    root.addEventListener("click", open);
    root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
  }

  /* ---- Home Assistant card API ---- */
  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    const { options, defaults, sensors } = this.constructor.spec, old = this._config;
    const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.map(String).includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
    for (const [key, list] of Object.entries(options)) [].concat(config[key] === undefined || config[key] === null ? [] : config[key]).forEach((v) => check(key, v, list));
    const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== "").map(([k, v]) => [k, asListed(options[k], v)]));
    /* No title setting means the location name, an empty one means no title */
    this._config = { ...defaults, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
    if (!old || Object.keys(sensors).some((k) => old[k] !== this._config[k])) this.forget();
    this._watch(); this._update();
  }

  set hass(hass) {
    const old = this._hass, c = this._config || {}, ids = [...Object.keys(this.constructor.spec.sensors), "weather_entity"].map((k) => c[k]).filter(Boolean);
    this._hass = hass; this._watch();
    /* Keep the chart going between two loads of the history */
    for (const [id, list] of Object.entries(this._live)) {
      const s = hass.states[id];
      if (!s || (old && old.states[id] === s)) continue;
      const v = parseFloat(s.state);
      if (!Number.isNaN(v)) list.push({ t: Date.parse(s.last_updated || s.last_changed || "") || this._now, v: this._base(id, v) });
    }
    if (!old || ["language", "config", "locale", "themes"].some((k) => old[k] !== hass[k]) || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
  }

  getCardSize() { return Math.max(4, Math.round(((this._view || {}).h || 340) / 50)); }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  static getStubConfig(hass) { return discover(hass, this.spec.sensors); }
  static getConfigElement() { return document.createElement(`${this.spec.tag}-editor`); }

  /* ---- Life cycle ---- */
  connectedCallback() {
    this._ro = new ResizeObserver(([e]) => this._sized(Math.round(e.contentRect.width), Math.round(e.contentRect.height)));
    this._ro.observe(this);
    this._io = new IntersectionObserver((l) => { this._seen = l[l.length - 1].isIntersecting; this._run(); });
    this._io.observe(this);
    this._quiet = matchMedia("(prefers-reduced-motion:reduce)");
    this._timer = setInterval(() => this._update(), MIN);
    this._watch(); this._update();
  }
  disconnectedCallback() {
    this._forecast.stop();
    if (this._ro) this._ro.disconnect();
    if (this._io) this._io.disconnect();
    clearInterval(this._timer); cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  _sized(w) { if (w && w !== this._width) { this._width = w; this._update(); } }

  /* ---- Data ---- */
  /* The forecast, for cards with a weather service: this._forecast.days(now, tz, n), .hours and .line(). See src/forecast.js. */
  _watch() { const c = this._config; if (c && this._hass && this.isConnected) this._forecast.watch(this._hass, c.forecast === false ? null : c.weather_entity); }
  /* previewNow lets a demo page fix the clock, forget() drops the history it has loaded. Home Assistant uses neither. */
  get _now() { return this.previewNow || Date.now(); }
  forget() { this._key = ""; this._past = {}; this._live = {}; }
  get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
  get _sun() { const p = this._hass.config || {}; return known(p.latitude) ? sunAt(this._now, p.latitude, p.longitude) : { height: 30, azimuth: 180 }; }
  _unitOf(id) { const s = id && this._hass && this._hass.states[id]; return (s && (s.attributes || {}).unit_of_measurement) || ""; }
  _kindOf(id) { const c = this._config, e = Object.entries(this.constructor.spec.sensors).find(([k]) => c[k] === id); return e ? e[1].base || "plain" : "plain"; }
  _base(id, v) { return BASE[this._kindOf(id)](v, this._unitOf(id)); }
  /* The value of a sensor now, in the unit the card works with */
  _get(key) {
    const id = this._config[key], s = id && this._hass.states[id], v = s ? parseFloat(s.state) : NaN;
    return Number.isNaN(v) ? null : this._base(id, v);
  }
  /* Its history, in the same unit. What arrived after the last load is added at the end. */
  _list(key) {
    const id = this._config[key], past = this._past[id] || [], end = past.length ? past[past.length - 1].t : -Infinity;
    return [...past, ...(this._live[id] || []).filter((q) => q.t > end)];
  }

  /* Averages every 5 minutes (every hour for long charts) from the statistics. Sensors without statistics give their history. */
  async _load(now, tz) {
    const h = this._hass, want = this.want(now, tz).filter((q) => q.id && h.states[q.id]);
    if (!h.callWS || !want.length) return;
    const early = Math.min(...want.map((q) => q.from)), every = (now - early > 4 * DAY ? 30 : 5) * MIN, key = JSON.stringify([want.map((q) => [q.id, Math.round((now - q.from) / HOUR), q.raw]), Math.floor(now / every)]);
    if (key === this._key) return;
    this._key = key;
    const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${this.constructor.spec.tag}: no history available`, err); return null; });
    const ids = (l) => [...new Set(l.map((q) => q.id))], from = (l) => Math.min(...l.map((q) => q.from)), long = now - from(want) > 4 * DAY;
    const stats = async (l) => {
      const r = l.length && (await soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: ids(l), period: long ? "hour" : "5minute", start_time: iso(from(l)), end_time: iso(now), types: ["mean", "min", "max"] })));
      return Object.fromEntries(Object.entries(r || {}).map(([id, list]) => { const b = (v) => (known(v) ? this._base(id, v) : null); return [id, list.map((q) => ({ t: +q.start + (long ? HOUR : 5 * MIN) / 2, v: b(q.mean), lo: b(q.min), hi: b(q.max) })).filter((q) => q.t && known(q.v))]; }));
    };
    const history = async (l) => {
      const r = l.length && (await soft(h.callWS({ type: "history/history_during_period", entity_ids: ids(l), start_time: iso(from(l)), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false })));
      return Object.fromEntries(Object.entries(r || {}).map(([id, list]) => [id, this._even(id, list, now)]));
    };
    const [a, b] = await Promise.all([stats(want.filter((q) => !q.raw)), history(want.filter((q) => q.raw))]);
    const rest = await history(want.filter((q) => !q.raw && !(a[q.id] && a[q.id].length)));
    if (key !== this._key) return;
    this._past = { ...a, ...b, ...rest };
    for (const q of want) this._live[q.id] = this._live[q.id] || [];
    this._update();
  }
  /* The history only has changes: a value holds until the next one. This reads it every 5 minutes. */
  _even(id, list, now) {
    const q = list.map((s) => ({ t: (s.lu || s.lc) * 1000, v: parseFloat(s.s) })).filter((s) => s.t).sort((x, y) => x.t - y.t), out = [];
    for (let t = q.length ? q[0].t : now, i = 0; t < now; t += 5 * MIN) {
      while (i + 1 < q.length && q[i + 1].t <= t) i++;
      if (q[i] && !Number.isNaN(q[i].v)) out.push({ t, v: this._base(id, q[i].v) });
    }
    return out;
  }

  /* ---- Words and numbers ---- */
  _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
  _locale() { return localeOf(this._hass, this._lang()); }
  /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
  _ampm() {
    const h = this._hass.locale || {}, f = h.time_format;
    if (f === "12" || f === "24") return f === "12";
    return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
  }
  _raw(k) { return this._config.texts[k] || this.constructor.spec.texts[this._lang()][k] || ""; }
  _tr(k, vars = {}) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
  _number(v, digits = 0, sign, exact) {
    const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
    return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, minimumFractionDigits: exact ? digits : 0, useGrouping: f === "none" || exact ? false : "always", signDisplay: sign ? "exceptZero" : "negative" }).format(v).replace(/^-/, "\u2212");
  }
  _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
  _day(ms, tz, o = { month: "short", day: "numeric" }) { const s = new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); return s[0].toUpperCase() + s.slice(1); }
  /* Fahrenheit when the card or the sensor asks for it */
  _isF() { const u = this._config.units; return u === "F" || (u !== "C" && /F/.test(this._unitOf(this._config[Object.keys(this.constructor.spec.sensors).find((k) => this.constructor.spec.sensors[k].base === "temp" && this._config[k])]))); }
  _deg(v, digits = 1, unit) { return known(v) ? `${this._number(this._isF() ? v * 1.8 + 32 : v, digits)}${unit ? `\u00a0°${this._isF() ? "F" : "C"}` : "°"}` : "-"; }
  _diff(v, digits = 1, sign = true) { return known(v) ? `${this._number(this._isF() ? v * 1.8 : v, digits, sign)}°` : "-"; }

  /* ---- Building the card ---- */
  _update() {
    if (!this._config || !this._hass || !this.isConnected || !this._width) return;
    const c = this._config, $ = this._$, now = this._now, tz = this._tz, look = getComputedStyle($.card), plain = c.look === "plain";
    this._ink = toHexColor(look.color, "#212121"); this._paper = toHexColor(look.backgroundColor, "#ffffff");
    const m = this.model(now, tz), tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
    $.msg.hidden = !!m; $.scene.hidden = !m;
    if (!m) { $.alert.hidden = true; put($.msg, esc(this._raw("no_sensor"))); this._view = null; return; }
    this._load(now, tz);
    $.scene.classList.toggle("plain", plain);

    const head = this._title(), h = m.head;
    put($.hd, `<div${tap(h.id)}>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(h.title)}</div><div class="sub">${esc(h.detail || "")}</div></div>`
      + `<div${tap(h.numId || h.id)}>${head ? `<div class="sub">${esc(this._time(now, tz))}</div>` : ""}${h.num ? `<div class="num">${esc(h.num)}</div><div class="sub">${esc(h.of || "")}</div>` : ""}</div>`);
    this._fit($.hd.querySelector(".big"));

    $.alert.hidden = !m.alert;
    if (m.alert) {
      const own = c.alert_color && c.alert_color !== "level" ? (c.alert_color === "red" ? ALARM.red[0] : toHexColor(c.alert_color)) : null, [bg, ink] = own ? [own, inkOn(own)] : ALARM[m.alert.level];
      $.alert.style.background = bg; $.alert.style.color = ink;
      put($.alert, `<b>${WARNING}${esc(m.alert.title)}</b><span>${esc(m.alert.text)}</span>`);
    }

    const cells = m.cells || [];
    $.fields.hidden = !cells.length; $.fields.classList.toggle("small", this._width < 345); $.fields.classList.remove("tight");
    if (cells.length) put($.fields, cells.map((q) => `<div${tap(q.id)}><span>${q.color ? `<i style="border-color:${q.color}${q.dotted ? ";border-top-style:dotted" : ""}"></i>` : ""}${esc(q.label)}</span>${esc(q.value)}</div>`).join(""));
    /* A long value gets more room than its neighbors */
    if ([...$.fields.children].some((n) => n.scrollWidth > n.clientWidth + 1)) $.fields.classList.add("tight");

    const v = this.plan(m, { w: this._width, top: head ? 103 : 84, foot: cells.length ? Math.ceil(cells.length / 3) * 48 - 10 + 16 : 0, plain });
    this._view = { ...v, w: this._width, m, plain };
    $.scene.style.height = `${v.h}px`; $.fields.style.bottom = `${16 + (v.below || 0)}px`;
    put($.over, (v.labels || []).map((q) => `<span class="${q.on || ""}" style="left:${n1(q.x)}px;top:${n1(q.y)}px${q.color ? `;color:${q.color}` : ""}">${esc(q.text)}</span>`).join(""));
    $.canvas.setAttribute("role", "img"); $.canvas.setAttribute("aria-label", [h.title, h.detail, h.num && `${h.num} ${h.of || ""}`].filter(Boolean).join(", "));
    this._paint(0);
    this._run();
  }

  /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
  _title() {
    const c = this._config;
    return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
  }
  /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
  _fit(big) {
    big.style.cssText = "";
    const k = big.clientWidth / (big.scrollWidth || 1);
    if (k < 1) big.style.fontSize = `${Math.max(19, Math.floor(26 * k * 2) / 2)}px`;
    if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
  }
  /* Hours below a chart that goes from a to b: every 6 hours, fewer on narrow cards */
  _hours(a, b, X, y, tz, step = 6, now) {
    const out = [], first = dayStart(a, tz), narrow = this._width < 330;
    for (let i = 0; i <= 60; i++) {
      const p = parts(first, tz), t = wallTime(p.year, p.month, p.day, i * step * (narrow ? 2 : 1), tz);
      if (t < a - MIN || t > b + MIN) continue;
      const x = X(t);
      if (now && x > X(now) - 68) continue;
      if (x >= 30 && x <= this._width - 30) out.push({ x, y, text: this._time(t, tz, true), on: "mid dim" });
    }
    if (now) out.push({ x: this._width - 16, y, text: this._raw("now"), on: "end on" });
    return out;
  }

  /* ---- Painting ---- */
  _paint(dt) {
    const v = this._view, C = this._$.canvas;
    if (!v) return;
    const d = clamp(window.devicePixelRatio || 1, 1, 2), a = Math.round(v.w * d), b = Math.round(v.h * d), g = C.getContext("2d");
    if (C.width !== a || C.height !== b) { C.width = a; C.height = b; C.style.width = `${v.w}px`; C.style.height = `${v.h}px`; }
    this._clock += dt;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, v.w, v.h);
    this.draw(g, v, dt);
  }
  _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
  _run() {
    if (!this._view || !this.isConnected || this._raf || !this._seen || this._stillNow()) return;
    let last = 0;
    const step = (ts) => {
      if (!this._view || !this._seen || !this.isConnected || this._stillNow()) { this._raf = 0; return; }
      this._raf = requestAnimationFrame(step);
      const calm = this._config.motion === "calm";
      if (!last) last = ts - 16;
      if (ts - last < (calm ? 40 : 14)) return;
      const dt = Math.min(0.1, (ts - last) / 1000);
      last = ts;
      this._paint(calm ? dt * 0.55 : dt);
    };
    this._raf = requestAnimationFrame(step);
  }
}

/* ------------------------------------------------------------------ */
/* The visual editor, made from the spec                               */
/* ------------------------------------------------------------------ */
/* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
function tidyConfig({ defaults, options }, value) {
  const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined).map(([k, v]) => [k, asListed(options[k], v)])), config = keep({ ...value, texts: keep(value.texts || {}) });
  if (!Object.keys(config.texts).length) delete config.texts;
  if (value.name === "") config.name = "";
  for (const [k, v] of Object.entries(defaults)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
  return config;
}
/* The pieces every form is made of */
function formParts(spec, lang) {
  const E = spec.editor[lang], X = spec.texts[lang], label = (name, v) => (name === "language" && v !== "auto" ? languageName(v) : E[`${name}_${v}`] || E[v] || X[`field_${v}`] || String(v));
  const pick = (list) => list.map((v) => ({ value: String(v), label: v }));
  return {
    E, X,
    sensor: (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } }),
    toggle: (name) => ({ name, selector: { boolean: {} } }),
    number: (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: "box", ...(unit ? { unit_of_measurement: unit } : {}) } } }),
    choice: (name, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: pick(spec.options[name] || ["level", "red"]).map((o) => ({ ...o, label: label(name, o.label) })) } } }),
    many: (name) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: pick(spec.options[name]).map((o) => ({ ...o, label: label(name, o.label) })) } } }),
    grid: (...schema) => ({ type: "grid", name: "", schema }),
    group: (title, icon, schema, expanded) => ({ type: "expandable", title: E[title] || title, icon, expanded: !!expanded, schema }),
    words: (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: spec.groups[group].map((name) => ({ name, selector: { text: {} } })) }),
  };
}
function editorOf(Card) {
  const S = Card.spec;
  return class extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          const value = { ...e.detail.value };
          /* Home Assistant sends nothing for an emptied field */
          value.name = value.name || "";
          if (value.name === this._place()) delete value.name;
          this._config = tidyConfig(S, value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      const data = { ...S.defaults, ...this._config }, key = [lang, data.look, data.layout, data.focus].join();
      if (key !== this._made) {
        const p = formParts(S, lang), { E, X } = p;
        this._made = key;
        /* Sensors are open at the start only when some are missing */
        this._ready = this._ready === undefined ? Object.entries(S.sensors).every(([k, w]) => !w.main || this._config[k]) : this._ready;
        this._form.schema = [{ name: "name", selector: { text: {} } }, p.toggle("show_header"), ...S.form(p, data, this._ready), ...(S.focus ? [forecastForm(E)] : []), ...(S.says ? S.says(data) : Object.keys(S.groups)).map((g) => p.words(g, "mdi:format-text"))];
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const text = Object.fromEntries(Object.entries(S.options).filter(([k]) => !Array.isArray(data[k])).map(([k]) => [k, String(data[k])]));
      this._form.data = { ...data, ...text, name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} };
    }
  };
}

/* Makes the card known to Home Assistant. With `focus` in its spec it also gets a last line about tomorrow, and the forecast on its back. */
function register(Card, lib) {
  const S = Card.spec;
  /* Home Assistant 2026.6 and later: offered in the card picker when you choose one of its sensors */
  const suggestion = lib.suggestion || ((hass, id) => {
    const s = hass.states[id], found = discover(hass, S.sensors, id), offer = Object.entries(S.sensors).filter(([, w]) => w.main || w.offer).map(([k]) => found[k]);
    return s && offer.includes(id) ? { config: { type: `custom:${S.tag}`, ...(S.focus ? withWeather(hass, found) : found) } } : null;
  });
  Card.lib = LIB[S.tag.slice(7, -5)] = { CARD: S.card, TEXTS: S.texts, TEXT_GROUPS: S.groups, EDITOR: S.editor, OPTIONS: S.options, DEFAULTS: S.defaults, SENSORS: S.sensors, tidy: (v) => tidyConfig(S, v), findSensors: (hass, near) => discover(hass, S.sensors, near), suggestion, form: (lang, data = {}) => [...S.form(formParts(S, lang), { ...S.defaults, ...data }, true), ...(S.focus ? [forecastForm(S.editor[lang])] : [])], sunAt, slots, range, around, vapor, dewPoint, wetBulb, heat, BASE, dayStart, parts, inkOn, languageName, languageOf, ...lib };
  if (customElements.get(S.tag)) return;
  customElements.define(S.tag, S.focus ? turning(Card, S.focus.about, S.focus) : Card);
  customElements.define(`${S.tag}-editor`, signed((S.editorOf || editorOf)(Card)));
  addToPicker(S.card, { type: S.tag, documentationURL: `https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/${S.tag.slice(7, -5)}/README.md`, getEntitySuggestion: suggestion });
}

/*
 * Elements - Temperature
 * Two values, kept apart: the air, compared with yesterday and the day before, and what it feels like,
 * from sun (black globe), wind and humidity.
 */
{
  const { TEXTS, EDITOR, CARD } = wordsOf("temperature");
  /* Up to which perceived temperature each word goes. Close to the classes of thermal stress used in Europe (UTCI). */
  const FEELS = [[-27, "deadly_cold"], [-13, "very_cold"], [0, "cold"], [9, "chilly"], [16, "cool"], [26, "good"], [30, "warm"], [35, "hot"], [41, "very_hot"], [Infinity, "deadly_hot"]];
  const FIELDS = ["min", "max", "average", "dew", "humidity", "yesterday", "before", "shade", "sun", "feels_max", "feels_min", "globe", "wbgt", "radiant", "station", "wind"];
  const GROUPS = {
    words: ["much_warmer", "warmer", "same", "colder", "much_colder", "damper", "drier", "level_freezing", "level_cold", "level_chilly", "level_mild", "level_warm", "level_hot", "detail_more", "detail_less", "detail_same", "detail_none", "note_air", "note_humidity", "note_max"],
    feels: ["feels_like", ...FEELS.map(([, k]) => `feels_${k}`), "sun_adds", "sky_takes", "wind_takes", "damp_adds", "dry_takes", "why_none", "why_colder", "why_warmer", "why_station", "step_air", "step_sun", "step_sky", "step_humidity", "step_wind"],
    values: ["day_0", "day_1", "day_2", "last_0", "last_1", "last_2", "humidity", "dew", ...FIELDS.map((k) => `field_${k}`), "now"],
    alert: ["alert_title", "alert_msg", "alert_title_cold", "alert_msg_cold", "alert_title_frost", "alert_msg_frost"],
  };
  const OPTIONS = {
    feels: ["sun", "shade", "station", "none"], look: ["ridges", "lines", "stripes", "plain"], layout: ["both", "temperature", "humidity", "none"], window: ["day", "rolling"], motion: MOTIONS, language: LANGUAGES, units: ["auto", "C", "F"],
    fields: FIELDS,
  };
  const DEFAULTS = { feels: "sun", steps: false, globe_size: 60, look: "ridges", layout: "both", window: "day", motion: "full", language: "auto", units: "auto", show_header: true, days: true, fields: [], alert: true, heat_from: 35, cold_from: -13, frost: false, frost_from: 3, alert_color: "level", forecast: true, forecast_days: 7 };
  const OUT = /outdoor|outside|estern/;
  const SENSORS = {
    globe_entity: { offer: true, base: "temp", kind: [], must: true, yes: /black ?globe|globe ?temp|\bbgt\b|globo/, no: /wbgt|wet/ },
    wbgt_entity: { base: "temp", kind: [], must: true, yes: /wbgt|wet ?bulb ?globe/ },
    feels_entity: { base: "temp", kind: ["temperature"], must: true, yes: /feels|apparent|percepi/, no: /indoor/ },
    temp_entity: { main: true, base: "temp", kind: ["temperature"], yes: /outdoor temp|outside temp|temperatur\S* (estern|outdoor)|^temp/, best: OUT, no: /indoor|intern|dew|rugiada|feels|apparent|percepi|chill|heat index|globe|globo|bgt|wbgt|soil|suolo|water|acqua|\bch ?\d|cpu|wet ?bulb/ },
    humidity_entity: { main: true, kind: ["humidity"], yes: /outdoor hum|outside hum|umidit\S* estern/, best: OUT, no: /indoor|intern|soil|suolo|leaf|\bch ?\d/ },
    wind_entity: { base: "speed", kind: ["wind_speed"], yes: /wind ?speed|velocit\S* (del )?vento/, no: /gust|raffic|max|avg|average|media|10 ?m/ },
  };
  const LEVELS = [[0, "freezing"], [7, "cold"], [13, "chilly"], [19, "mild"], [26, "warm"], [Infinity, "hot"]];
  const WET = [[20, "#d8f3f8"], [45, "#9fe2ee"], [65, "#5fbdd3"], [82, "#2787a5"], [100, "#0f4d68"]];
  const N = 96, HUM = "#74cfe2", WARM = "#e4632c", COOL = "#2389b3", COLD = "#8fb6ff", LIGHT = "#fff3c4", GLOBE = "#0c111a";

  /* The three days to compare, today first: from, to */
  const daysOf = (now, tz, rolling) => [0, 1, 2].map((i) => (rolling ? [now - (i + 1) * DAY, now - i * DAY] : [dayStart(now, tz, -i), dayStart(now, tz, -i) + DAY]));
  /* Which word fits a difference in °C (or in percent for the humidity) */
  const compare = (d, wet) => (d === null ? null : wet ? (d >= 4 ? "damper" : d <= -4 ? "drier" : "same") : d >= 5 ? "much_warmer" : d >= 0.8 ? "warmer" : d <= -5 ? "much_colder" : d <= -0.8 ? "colder" : "same");

  /* ---- Perceived temperature ---- */
  const SIGMA = 5.67e-8, ZERO = 273.15;
  /* The heat that comes from everything around (sun, sky, walls), as a temperature. ISO 7726, black globe of `size` meters: Ecowitt's has 0.06, the one in the standard 0.15. */
  function radiant(globe, air, wind, size = 0.06) {
    const h = Math.max(1.4 * (Math.abs(globe - air) / size) ** 0.25, (6.3 * wind ** 0.6) / size ** 0.4);
    return Math.max(0, (globe + ZERO) ** 4 + (h / (0.95 * SIGMA)) * (globe - air)) ** 0.25 - ZERO;
  }
  /* Steadman's apparent temperature, the formula of the Australian weather service: air + humidity + wind + sun.
     A person takes in about half of what a black ball does: skin and clothes reflect some, and one side is always turned away. */
  function perceive(t, rh, wind, globe = null, size = 0.06) {
    const damp = 0.348 * vapor(t, rh) - 4.25, air = -0.7 * wind, tr = globe === null ? null : radiant(globe, t, wind, size);
    const sun = tr === null ? 0 : (0.7 * 0.5 * SIGMA * ((tr + ZERO) ** 4 - (t + ZERO) ** 4)) / (wind + 10);
    return { feels: t + damp + air + sun, shade: t + damp + air, sun, damp, wind: air, radiant: tr };
  }
  const levelOf = (v) => FEELS.find(([k]) => v < k)[1];

  /* Air that flows from the left around a ball. The lines are short pieces of the way the air takes. */
  class Flow {
    constructor() { this.list = []; this.n = 0; }
    draw(g, dt, { w, x0, y0, y1, cx, cy, r, wind, color, still }) {
      const force = clamp(wind / 12), speed = lerp(9, 170, force ** 0.7), many = Math.round(clamp(lerp(11, 40, force ** 0.8) * ((w - x0) / 220), 9, 60)), reach = lerp(24, 120, force), R = r + 5;
      const field = (x, y) => { const a = x - cx, b = y - cy, q = Math.max(R * R, a * a + b * b), k = (R * R) / (q * q); return [1 - k * (a * a - b * b), -2 * k * a * b]; };
      const born = (q, first) => { const i = ++this.n; q.x = lerp(x0, w * (first ? 1.1 : 0.9), hash(i * 1.7)); q.y = lerp(y0, y1, (i * 0.618) % 1); q.age = first ? (still ? 0.5 : hash(i * 3.1)) : 0; q.life = lerp(2.2, 4.4, hash(i * 4.7)); q.size = lerp(0.6, 1.25, hash(i * 5.3)); return q; };
      while (this.list.length < many) this.list.push(born({}, true));
      this.list.length = many; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash([]);
      for (const q of this.list) {
        const [u, z] = field(q.x, q.y); q.x += u * speed * q.size * dt; q.y += z * speed * q.size * dt; q.age += dt / q.life;
        if (q.age >= 1 || q.x > w + reach) born(q);
        if (Math.hypot(q.x - cx, q.y - cy) < R + 1) continue;
        g.strokeStyle = rgba(color, Math.sin(clamp(q.age) * Math.PI) * lerp(0.14, 0.46, (q.size - 0.6) / 0.65)); g.lineWidth = 0.8 + q.size * 0.7;
        g.beginPath(); g.moveTo(q.x, q.y);
        for (let i = 0, x = q.x, y = q.y; i < 12; i++) { const [a, b] = field(x, y), l = Math.hypot(a, b) || 1; x -= ((a / l) * reach * q.size) / 12; y -= ((b / l) * reach * q.size) / 12; if (x < x0) break; g.lineTo(x, y); }
        g.stroke();
      }
    }
  }

  const PART = `.feels{position:absolute;left:0;right:0;bottom:0;z-index:1;box-sizing:border-box;padding:0 16px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:16px}
  .feels .big{white-space:normal;line-height:29px;margin:1px 0 3px}.feels .sub{opacity:.94;text-wrap:balance}
  .feels .globe{display:grid;place-items:center;color:#fff;font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .feels .steps{grid-column:1/-1;display:grid;grid-auto-flow:column;grid-auto-columns:auto;justify-content:space-between;gap:8px;align-self:start;font-size:15px;font-weight:500;line-height:20px;font-variant-numeric:tabular-nums}.feels .steps span{display:block;font-size:12px;font-weight:400;line-height:16px;opacity:.86}`;

  class MaiHaTemperatureCard extends WeatherCard {
    constructor() {
      super(); this._flow = new Flow();
      const style = document.createElement("style"), part = document.createElement("div");
      style.textContent = PART; part.className = "feels"; part.id = "feels"; this.shadowRoot.append(style); this._$.scene.append(part); this._$.feels = part;
    }

    /* The history of the temperature and the humidity, and of the wind and the globe when the highest or lowest felt value is shown */
    want(now, tz) {
      const c = this._config, from = daysOf(now, tz, c.window === "rolling")[2][0], today = dayStart(now, tz), felt = (c.fields || []).some((k) => /^feels_/.test(k));
      return [{ id: c.temp_entity, from }, { id: c.humidity_entity, from }, ...(felt ? ["wind_entity", "globe_entity"].map((k) => ({ id: c[k], from: today })) : [])];
    }

    /* The rest of today, as the weather service expects it. It starts at the measured value and is all forecast four hours later. */
    _ahead([a, b], now, t) {
      const size = (b - a) / N, here = this._forecast.line(now, now, 1)[0];
      if (!known(here) || !known(t)) return null;
      return this._forecast.line(a + size / 2, b - size / 2, N).map((v, i) => { const at = a + (i + 0.5) * size; return v === null || at <= now ? null : v + (t - here) * Math.max(0, 1 - (at - now) / (4 * HOUR)); });
    }

    /* What it feels like now: value, word, reasons */
    _felt(now, tz, t, rh) {
      const c = this._config, wind = this._get("wind_entity"), globe = this._get("globe_entity"), said = this._get("feels_entity"), size = clamp(+c.globe_size || 60, 20, 400) / 1000, P = known(t) && known(rh) ? perceive(t, rh, wind || 0, globe, size) : null;
      const station = known(said) && (c.feels === "station" || !P), shade = c.feels === "shade", value = station ? said : P ? (shade ? P.shade : P.feels) : null, sun = P && !shade ? P.sun : 0, whole = (v) => this._diff(Math.abs(v), 0, false);
      /* The two things that matter most, in words */
      const parts = P && !station ? [[sun, "sun_adds", "sky_takes"], [P.wind, "", "wind_takes"], [P.damp, "damp_adds", rh < 45 ? "dry_takes" : ""]].map(([v, up, down]) => ({ v: Math.abs(v), k: v > 0 ? up : down })).filter((q) => q.k && q.v >= 0.95).sort((a, b) => b.v - a.v).slice(0, 2).map((q) => this._tr(q.k, { n: whole(q.v) })).join(", ") : "";
      const why = station ? this._raw("why_station") : parts ? parts[0].toUpperCase() + parts.slice(1) : value === null ? "" : Math.abs(value - t) < 0.95 ? this._raw("why_none") : this._tr(value < t ? "why_colder" : "why_warmer", { n: whole(value - t) });
      const step = (k, v) => ({ label: this._raw(`step_${k}`), value: this._diff(v, 1) }), steps = P && !station ? [{ label: this._raw("step_air"), value: this._deg(t) }, ...(shade || !known(globe) ? [] : [step(sun < 0 ? "sky" : "sun", sun)]), step("humidity", P.damp), ...(c.wind_entity ? [step("wind", P.wind)] : [])] : [];
      /* The highest and lowest felt value of today, only when somebody asks for it */
      let low = value, high = value;
      if (P && (c.fields || []).some((k) => /^feels_/.test(k))) {
        const from = dayStart(now, tz), n = Math.max(4, Math.round((now - from) / (15 * MIN))), row = (k) => slots(this._list(k), from, now, n), H = row("humidity_entity"), W = row("wind_entity"), G = row("globe_entity");
        row("temp_entity").forEach((v, i) => { if (v === null || H[i] === null || (c.globe_entity && !shade && G[i] === null)) return; const p = perceive(v, H[i], W[i] || 0, shade ? null : G[i], size).feels; low = Math.min(low, p); high = Math.max(high, p); });
      }
      return { value, P, wind: wind || 0, globe, said, why, steps, low, high, word: known(value) ? this._raw(`feels_${levelOf(value)}`) : "-", gain: P && known(globe) && !shade && !station ? clamp((P.radiant - t) / 52, -0.4, 1) : 0, id: station ? c.feels_entity : c.globe_entity || c.feels_entity || c.temp_entity };
    }

    model(now, tz) {
      const c = this._config, onlyWet = c.layout === "humidity" || !c.temp_entity, onlyTemp = c.layout === "temperature" || !c.humidity_entity, bare = c.layout === "none";
      if (!c.temp_entity && !c.humidity_entity) return null;
      const days = daysOf(now, tz, c.window === "rolling"), T = this._list("temp_entity"), H = this._list("humidity_entity"), t = this._get("temp_entity"), h = this._get("humidity_entity"), F = c.temp_entity ? this._felt(now, tz, t, h) : null, felt = F && c.feels !== "none" && known(F.value) ? F : null;
      const cut = (list, v) => days.map(([a, b], i) => { const s = slots(list.filter((q) => q.t <= now), a, b, N); if (i === 0 && known(v)) { const k = Math.min(N - 1, Math.floor(((now - a) / (b - a)) * N)); s[k] = v; for (let j = k + 1; j < N; j++) s[j] = null; } return s; });
      const temps = cut(T, t), wets = cut(H, h), R = days.map(([a, b]) => range(T, a, Math.min(b, now))), W = days.map(([a, b]) => range(H, a, Math.min(b, now)));
      const old = onlyWet ? around(H, now - DAY) : around(T, now - DAY), older = onlyWet ? around(H, now - 2 * DAY) : around(T, now - 2 * DAY), here = onlyWet ? h : t, diff = known(old) && known(here) ? here - old : null;
      const wet = (v) => (known(v) ? `${this._number(v)}%` : "-"), word = compare(diff, onlyWet), gap = diff === null ? "" : onlyWet ? wet(Math.abs(diff)) : this._diff(Math.abs(diff), 1, false), weekday = this._day(now - 2 * DAY, tz, { weekday: "long" });
      const flat = diff !== null && (onlyWet ? Math.abs(diff) < 0.5 : Math.abs(this._isF() ? diff * 1.8 : diff) < 0.05), top = R[0] ? Math.max(R[0].max.v, t ?? -99) : t, low = R[0] ? Math.min(R[0].min.v, t ?? 99) : t, P = F && F.P, dew = known(t) && known(h) ? this._deg(dewPoint(t, h)) : "-";
      const vars = { diff: gap, weekday, temperature: this._deg(t), humidity: wet(h), max: this._deg(top), dew, shade: this._deg(P && P.shade) };
      const round = this._width < 350 ? 0 : 1, span = (r, f) => (r ? `${f(r.min.v)} – ${f(r.max.v)}` : "-"), names = days.map((d, i) => this._tr(`${c.window === "rolling" ? "last" : "day"}_${i}`, vars));
      const speed = () => { const u = this._unitOf(c.wind_entity), s = SPEED[u] ? u : "km/h"; return F && c.wind_entity && known(this._get("wind_entity")) ? `${this._number(F.wind * SPEED[s], s === "m/s" ? 1 : 0)}\u00a0${s}` : "-"; }, wbgt = this._get("wbgt_entity") ?? (P && known(F.globe) ? 0.7 * wetBulb(t, h) + 0.2 * F.globe + 0.1 * t : null);
      const value = { min: this._deg(low), max: this._deg(top), average: this._deg(R[0] && R[0].mean), dew, humidity: wet(h), yesterday: onlyWet ? wet(old) : this._deg(old), before: onlyWet ? wet(older) : this._deg(older), shade: vars.shade, sun: this._deg(P && known(F.globe) ? P.feels : null), feels_max: this._deg(F && F.high), feels_min: this._deg(F && F.low), globe: this._deg(F && F.globe), wbgt: this._deg(wbgt), radiant: this._deg(P && P.radiant, 0), station: this._deg(F && F.said), wind: speed() };
      const id = onlyWet ? c.humidity_entity : c.temp_entity, ids = { humidity: c.humidity_entity, dew: c.humidity_entity, sun: c.globe_entity, feels_max: c.globe_entity, feels_min: c.globe_entity, globe: c.globe_entity, radiant: c.globe_entity, wbgt: c.wbgt_entity, station: c.feels_entity, wind: c.wind_entity };
      /* The three days double as the legend, so each one gets the color of its line */
      const plain = c.look === "plain", ink = plain ? this._ink : "#ffffff", lines = [plain ? (onlyWet ? COOL : WARM) : onlyWet ? HUM : heat(t ?? 10), rgba(ink, plain ? 0.6 : 0.78), rgba(ink, 0.42)];
      const feels = felt && felt.value, hot = known(feels) && feels >= +c.heat_from, cold = known(feels) && feels <= +c.cold_from, frost = c.frost && known(t) && t <= +c.frost_from;
      const bar = (level, key) => ({ level, title: this._tr(`alert_title${key}`, vars), text: this._tr(`alert_msg${key}`, vars) });
      return {
        now, tz, days, temps, wets, t, h, onlyWet, onlyTemp, bare, names, felt, ahead: bare || onlyWet || c.window === "rolling" ? null : this._ahead(days[0], now, t),
        head: {
          title: word ? this._raw(word) : known(t) ? this._raw(`level_${LEVELS.find(([k]) => t <= k)[1]}`) : "-", detail: diff === null ? this._raw("detail_none") : this._tr(flat ? "detail_same" : diff > 0 ? "detail_more" : "detail_less", vars),
          num: onlyWet ? wet(h) : this._deg(t, 1, true), of: onlyWet ? (known(t) ? this._deg(t, 1, true) : "") : felt ? this._raw("note_air") : known(h) ? this._tr("note_humidity", vars) : this._tr("note_max", vars), id,
        },
        legend: c.days && !bare ? names.map((label, i) => ({ label, color: c.look === "stripes" ? null : lines[i], dotted: i === 2 && c.look !== "ridges", value: onlyWet ? span(W[i], wet) : span(R[i], (v) => this._deg(v, round)), id })) : [],
        extra: (c.fields || []).map((k) => ({ label: this._tr(`field_${k}`, vars), value: value[k], id: ids[k] || id })),
        wetNow: known(h) ? this._tr("humidity", vars) : "", dewNow: known(t) && known(h) ? this._tr("dew", vars) : "",
        alert: c.alert && (hot || cold) ? (hot ? bar(feels >= 46 ? "purple" : feels >= 38 ? "red" : "orange", "") : bar(feels <= -27 ? "purple" : "blue", "_cold")) : frost ? bar(t <= 0 ? "blue" : "yellow", "_frost") : null,
        get cells() { return [...this.legend, ...this.extra]; },
      };
    }

    /* Room for a chart between the lowest and highest value of the three days */
    _scale(rows, least, pad) {
      const all = rows.flat().filter(known);
      if (!all.length) return { lo: 0, hi: 1 };
      const a = Math.min(...all), b = Math.max(...all), size = Math.max(least, b - a), mid = (a + b) / 2, lo = Math.min(a, mid - size / 2), hi = Math.max(b, mid + size / 2);
      return { lo: lo - size * pad, hi: hi + size * 0.12 };
    }

    plan(m, { w, top, foot, plain }) {
      const c = this._config, sun = this._sun.height, sky = skyAt(sun), dark = ease((-sun - 2) / 8), look = c.look, stripes = look === "stripes", labels = [], n = N, rolling = c.window === "rolling", end = rolling ? w - 11 : w, X = (i) => (rolling && i >= n - 1 ? end : ((i + 0.5) / n) * end), two = !m.onlyTemp && !m.onlyWet, strips = [];
      let y = top + (m.bare ? 8 : stripes ? 16 : 12), main = null, second = null;
      const [a, b] = m.days[0], nowX = ((m.now - a) / (b - a)) * end;
      if (m.bare) { /* Only the values */ }
      else if (stripes) {
        const row = (list, high, color, kind) => list.forEach((values, i) => { strips.push({ y, high, values, ahead: kind === "temp" && !i ? m.ahead : null, color, kind, i }); y += high + (kind === "wet" ? 2 : 3); });
        if (!m.onlyWet) row(m.temps, 34, heat, "temp");
        if (!m.onlyTemp) { if (!m.onlyWet) y += 5; row(m.wets, m.onlyWet ? 34 : 13, (v) => scale(WET, v), "wet"); }
        y -= 2;
      } else {
        const chart = (list, y0, high, least, pad, kind) => {
          const ahead = kind === "temp" ? m.ahead : null, s = this._scale(ahead ? [...list, ahead] : list, least, pad); if (kind === "wet") { s.hi = Math.min(s.hi, 104); s.lo = Math.max(0, s.lo); }
          const Y = (v) => y0 + high - ((v - s.lo) / (s.hi - s.lo)) * high, f = kind === "temp" && this._isF(), out = f ? (v) => v * 1.8 + 32 : (v) => v, back = f ? (v) => (v - 32) / 1.8 : (v) => v, L = out(s.lo), T = out(s.hi), step = [1, 2, 5, 10, 20, 25, 50].find((q) => (T - L) / q <= high / 26) || 50, lines = [];
          for (let v = Math.ceil(L / step) * step; v <= T; v += step) { const at = Y(back(v)); if (at > y0 + 8 && at < y0 + high - 14 && (kind !== "wet" || v <= 100)) { lines.push(at); labels.push({ x: 16, y: at, text: kind === "wet" ? `${v}%` : `${this._number(v)}°`, on: "up pill" }); } }
          return { list, ahead, y0, high, base: y0 + high, Y, lines, kind, s };
        };
        const wet = m.onlyWet;
        main = chart(wet ? m.wets : m.temps, y, two ? 126 : 150, wet ? 24 : 6, wet ? 0.25 : 0.2, wet ? "wet" : "temp"); y = main.base;
        if (two) { labels.push({ x: 16, y: y + 9, text: m.wetNow, on: "on" }, { x: w - 16, y: y + 9, text: m.dewNow, on: "end dim" }); second = chart(m.wets, y + 26, 54, 30, 0.12, "wet"); second.lines = []; labels.splice(0, labels.length, ...labels.filter((q) => !(q.y > second.y0 && /pill/.test(q.on)))); y = second.base; }
      }
      if (!m.bare) labels.push(...(rolling ? this._hours(a, b, (t) => ((t - a) / (b - a)) * end, y + 7, m.tz, 6, m.now) : [6, 12, 18].map((h) => ({ x: (h / 24) * w, y: y + 7, text: this._time(a + h * HOUR, m.tz, true), on: "mid dim" }))));
      if (stripes) strips.forEach((r) => { if (r.kind === "wet" && !m.onlyWet) return; const first = r.values.find(known); labels.push({ x: 16, y: r.y + r.high / 2, text: m.names[r.i], on: "up on", color: first === undefined ? undefined : inkOn(r.color(first)) }); });
      const body = y + (m.bare ? (foot ? 12 : 0) : 32) + (foot || (m.bare ? 8 : 2));
      /* The part for what it feels like, below everything else: a flat field in the color of the heat */
      let part = null;
      if (m.felt) {
        const r = w < 340 ? 40 : 46, steps = c.steps && m.felt.steps.length > 1 ? 50 : 0, warm = heat(m.felt.value), tone = plain ? mix(this._paper, warm, 0.24) : mix(warm, "#0b1838", 0.52 * dark);
        const high = Math.max(2 * r + 26, this._words || 0);
        part = { y: body, h: high + steps, r, cx: w - 16 - r, cy: body + high / 2, steps, tone, ink: plain ? this._ink : inkOn(tone), up: sun > -0.8 };
      }
      return { h: body + (part ? part.h : 0), below: part ? part.h : 0, top, sky, dark, look, plain, labels, strips, main, second, nowX, rolling, base: y, X, part };
    }

    _update() {
      super._update();
      const v = this._view, $ = this._$.feels, F = v && v.part && v.m.felt;
      $.hidden = !F;
      if (!F) return;
      const { h, r, steps, ink } = v.part, text = this._deg(F.value);
      $.style.cssText = `height:${h}px;color:${ink};grid-template-rows:${h - steps}px${steps ? ` ${steps}px` : ""}`; $.dataset.e = F.id || ""; $.setAttribute("role", "button"); $.setAttribute("tabindex", "0");
      put($, `<div><div class="sub">${esc(this._raw("feels_like"))}</div><div class="big">${esc(F.word)}</div><div class="sub">${esc(F.why)}</div></div><div class="globe" style="width:${2 * r}px;height:${2 * r}px;font-size:${Math.round(r * (text.length > 5 ? 0.5 : 0.57))}px"><span style="padding-left:.2em">${esc(text)}</span></div>`
        + (steps ? `<div class="steps">${F.steps.map((q) => `<div><span>${esc(q.label)}</span>${esc(q.value)}</div>`).join("")}</div>` : ""));
      /* Words on more lines need a higher part */
      const words = $.firstElementChild.offsetHeight + 24, was = this._words;
      this._words = words;
      if (words !== was && Math.max(2 * r + 26, words) + steps !== h) this._update();
    }

    draw(g, v, dt) {
      const { w, h, m, plain, look, X } = v, ink = plain ? this._ink : "#ffffff", ground = plain ? this._paper : groundOf(v.sky[0]), edge = v.main ? v.main.base : m.bare && !m.cells.length ? h : v.base;
      if (!plain) { paintSky(g, w, edge, m.bare ? [v.sky[0], mix(v.sky[0], v.sky[1], 0.35)] : v.sky); stars(g, w, v.top + 30, v.dark, this._clock); }
      g.fillStyle = ground; g.fillRect(0, edge, w, h);
      if (look === "stripes" && v.strips.length) this._stripes(g, v); else for (const c of [v.main, v.second]) if (c) this._chart(g, v, c, X, ink);
      if (v.part) this._part(g, v, dt);
    }

    _stripes(g, v) {
      const { w, h } = v; g.fillRect(0, v.strips[0].y - 3, w, h);
      for (const r of v.strips) {
        const n = 48, size = w / n;
        for (let i = 0; i < n; i++) {
          const a = r.values[i * 2], b = r.values[i * 2 + 1], q = known(a) && known(b) ? (a + b) / 2 : known(a) ? a : b;
          g.fillStyle = known(q) ? r.color(q) : rgba("#ffffff", 0.06); g.fillRect(i * size - 0.3, r.y, size + 0.6, r.high);
          /* What is still to come is paler */
          const next = !known(q) && r.ahead ? r.ahead[i * 2 + 1] ?? r.ahead[i * 2] : null;
          if (known(next)) { g.fillStyle = rgba(r.color(next), 0.42); g.fillRect(i * size, r.y, size, r.high); }
        }
        if (r.i === 0) { const x = clamp(v.nowX, 2, w - 2); g.fillStyle = "#ffffff"; g.fillRect(x - 1, r.y - 2, 2, r.high + 4); }
      }
    }

    _chart(g, v, c, X, ink) {
      const { w, m, plain, look } = v, beat = 0.5 + 0.5 * Math.sin(this._clock * 1.6);
      const wet = c.kind === "wet", small = c === v.second, [today, before, older] = c.list.map((l) => pieces(l, X, c.Y).map((p) => { const q = p.slice(); if (q[0][0] < 8) q.unshift([-2, q[0][1]]); if (q[q.length - 1][0] > w - 14 && (look === "ridges" || !v.rolling)) q.push([w + 2, q[q.length - 1][1]]); return q; }));
      const now = wet ? m.h : m.t, end = known(now) ? [v.nowX, c.Y(now)] : null;
      if (end && today.length && !v.rolling) { const l = today[today.length - 1]; if (Math.abs(l[l.length - 1][0] - end[0]) < 24) { while (l.length > 1 && l[l.length - 1][0] > end[0] - 1) l.pop(); l.push(end); } }
      const main = plain ? (wet ? COOL : WARM) : wet ? HUM : null, tint = (alpha) => { if (main) return rgba(main, alpha); const q = g.createLinearGradient(0, c.y0, 0, c.base); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, rgba(heat(lerp(c.s.hi, c.s.lo, i / 6)), alpha)); return q; };
      g.save(); g.beginPath(); g.rect(0, c.y0 - 8, w, c.high + 8); g.clip();
      if (look === "ridges") {
        g.fillStyle = plain ? rgba(ink, 0.07) : small ? rgba(HUM, 0.13) : rgba("#ffffff", 0.16); fillUnder(g, older, c.base + 1);
        g.fillStyle = plain ? rgba(ink, 0.1) : small ? rgba(HUM, 0.2) : rgba("#ffffff", 0.24); fillUnder(g, before, c.base + 1);
        g.fillStyle = tint(small ? 0.72 : 0.9); fillUnder(g, today, c.base + 1);
      }
      g.strokeStyle = rgba(ink, plain ? 0.16 : 0.24); g.lineWidth = 1; g.setLineDash([2, 4]); for (const y of c.lines) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } g.setLineDash([]);
      const thin = look === "ridges" ? 1.3 : 1.7;
      stroke(g, older, rgba(ink, plain ? 0.42 : 0.5), thin, look === "ridges" ? null : [1, 4.5]);
      stroke(g, before, rgba(ink, plain ? 0.6 : 0.78), thin);
      stroke(g, today, look === "ridges" && !plain ? "#ffffff" : tint(1), small ? 2 : 2.6);
      if (c.ahead && end) for (const p of pieces(c.ahead, X, c.Y).slice(0, 1)) stroke(g, [[end, ...p.filter((q) => q[0] > end[0] + 3), [w + 2, p[p.length - 1][1]]]], look === "ridges" && !plain ? "#ffffff" : tint(1), 2.4, [0.1, 5.2]);
      if (end) {
        g.strokeStyle = rgba(ink, 0.6); g.lineWidth = 1.4; g.setLineDash([1.5, 3.5]); g.beginPath(); g.moveTo(end[0], end[1]); g.lineTo(end[0], c.base); g.stroke(); g.setLineDash([]);
        const x = clamp(end[0], 8, w - 8), tone = main || heat(now);
        g.fillStyle = rgba(plain ? tone : "#ffffff", 0.22 * (1 - beat)); g.beginPath(); g.arc(x, end[1], 6 + 6 * beat, 0, TAU); g.fill();
        dot(g, x, end[1], small ? 3.6 : 4.8, plain ? tone : "#ffffff", plain ? this._paper : null); if (!plain) dot(g, x, end[1], small ? 2 : 2.8, tone);
      }
      g.restore();
      g.fillStyle = rgba(ink, plain ? 0.22 : 0.42); g.fillRect(0, c.base - 0.5, w, 1);
    }

    /* The black globe: as much sun on it as it gets now, and as much wind around it */
    _part(g, v, dt) {
      const { w, m, plain } = v, { y, h, r, cx, cy, tone, ink, up } = v.part, F = m.felt, gain = Math.max(0, F.gain), t = this._clock, hot = heat(Math.min(39, known(F.globe) ? F.globe : F.value));
      g.save(); g.beginPath(); g.rect(0, y, w, h + 2); g.clip();
      g.fillStyle = tone; g.fillRect(0, y, w, h + 2);
      const sx = cx - Math.max(118, w * 0.33), sy = y + 3, dx = cx - sx, dy = cy - sy, far = Math.hypot(dx, dy), nx = -dy / far, ny = dx / far, sunny = up && gain > 0.03;
      if (sunny) {
        const beam = g.createLinearGradient(sx, sy, cx, cy), soft = 0.97 + 0.03 * Math.sin(t * 1.1); beam.addColorStop(0, rgba(LIGHT, 0.2 + 0.65 * gain)); beam.addColorStop(1, rgba(LIGHT, 0.06 + 0.4 * gain));
        g.fillStyle = beam; g.beginPath(); g.moveTo(sx + nx * 17, sy + ny * 17); g.lineTo(cx + nx * r, cy + ny * r); g.lineTo(cx - nx * r, cy - ny * r); g.lineTo(sx - nx * 17, sy - ny * 17); g.closePath(); g.fill();
        dot(g, sx, sy, 28 * soft, rgba(LIGHT, 0.2 + 0.3 * gain)); dot(g, sx, sy, 18, mix(tone, "#fff3b8", 0.5 + 0.5 * gain));
      }
      if (F.wind >= 0.2) this._flow.draw(g, dt, { w, x0: cx - r - clamp(w * 0.2, 46, 120), y0: y - 4, y1: y + h - v.part.steps + 4, cx, cy, r, wind: F.wind, color: ink, still: this._stillNow() });
      /* The heat it gives back, or the cold of a clear night */
      for (let i = 2; i > 0; i--) dot(g, cx, cy, r + i * (2 + 5 * Math.abs(F.gain)) * (1 + 0.12 * Math.sin(t * 1.1 - i * 0.8)), rgba(F.gain >= 0 ? LIGHT : COLD, 0.1 + 0.2 * Math.abs(F.gain)));
      dot(g, cx, cy, r, GLOBE);
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip();
      const lx = sunny ? cx - (dx / far) * r * 0.9 : cx - r * 0.4, ly = sunny ? cy - (dy / far) * r * 0.9 : cy - r * 0.95, lit = g.createRadialGradient(lx, ly, 0, lx, ly, r * (sunny ? 1.25 : 1.1)), glow = sunny ? hot : "#7f95c4", strong = sunny ? 0.25 + 0.7 * gain : 0.26;
      lit.addColorStop(0, rgba(glow, strong)); lit.addColorStop(0.5, rgba(glow, strong * 0.4)); lit.addColorStop(1, rgba(glow, 0)); g.fillStyle = lit; g.fillRect(cx - r, cy - r, r * 2, r * 2);
      g.restore();
      if (plain) { g.strokeStyle = rgba("#ffffff", 0.18); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r - 0.5, 0, TAU); g.stroke(); }
      if (v.part.steps) { g.fillStyle = rgba(ink, 0.16); g.fillRect(16, y + h - v.part.steps - 1, w - 32, 1); }
      g.restore();
    }
  }

  MaiHaTemperatureCard.spec = {
    tag: "mai-ha-temperature-card", card: CARD,
    /* The line about tomorrow, and the forecast on the back: src/forecast.js */
    focus: { about: "temperature", floor: floorOf, units: (card) => ({ units: card._isF() ? "F" : "C" }) },
    texts: TEXTS, groups: GROUPS, editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: SENSORS,
    form: (p, c, ready) => [
      p.group("_sensors", "mdi:thermometer", ["temp_entity", "humidity_entity", "wind_entity", "globe_entity", "feels_entity", "wbgt_entity"].map(p.sensor), !ready),
      p.group("_feels", "mdi:sun-thermometer-outline", [p.choice("feels"), p.toggle("steps"), p.number("globe_size", 20, 400, 1, "mm")], ready),
      p.group("_look", "mdi:palette-outline", [p.grid(p.choice("look"), p.choice("layout"), p.choice("window"), p.choice("units"), p.choice("motion"), p.choice("language"))], ready),
      p.group("_show", "mdi:format-list-bulleted", [p.toggle("days"), p.many("fields")]),
      p.group("_alert", "mdi:alert-outline", [p.toggle("alert"), p.grid(p.number("heat_from", 20, 60, 1, "°C"), p.number("cold_from", -50, 10, 1, "°C")), p.toggle("frost"), p.grid(p.number("frost_from", -10, 10, 0.5, "°C"), p.choice("alert_color", true))]),
    ],
  };
  register(MaiHaTemperatureCard, { daysOf, compare, radiant, perceive, levelOf });
}

/*
 * Elements - Wind
 * The wind as it blows now, a wind rose with where it came from, the speed hour by hour,
 * and one small line about the pressure: when it drops, more wind is on its way.
 */
{
  const { TEXTS, EDITOR, CARD } = wordsOf("wind");
  const FORCES = [...Array(13).keys()].map((i) => `force_${i}`), POINTS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"], FIELDS = ["speed", "gust", "max", "average", "direction", "main", "force", "name"];
  /* The names of the Mediterranean wind rose, the same in every language */
  const NAMES = ["Tramontana", "Grecale", "Levante", "Scirocco", "Ostro", "Libeccio", "Ponente", "Maestrale"];
  const GROUPS = {
    wind: [...FORCES, "detail", "detail_up", "detail_down", "detail_calm", "detail_none", "gusts", ...POINTS],
    values: [...FIELDS.map((k) => `field_${k}`), "letters", "now", "pressure", "soon", "soon_storm", "soon_more", "soon_less", "soon_same"],
    alert: ["alert_title", "alert_msg", "alert_title_storm", "alert_msg_storm", "alert_title_drop", "alert_msg_drop"],
  };
  const OPTIONS = { look: ["sky", "plain"], layout: ["both", "rose", "chart"], rose: ["petals", "trail"], window: [12, 24, 48, 168], motion: MOTIONS, language: LANGUAGES, units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], fields: FIELDS };
  const DEFAULTS = { look: "sky", layout: "both", rose: "petals", window: 24, motion: "full", language: "auto", units: "auto", show_header: true, fields: ["max", "average", "main"], alert: true, alert_from: 62, drop_from: 6, alert_color: "level", forecast: true, forecast_days: 7 };
  const SENSORS = {
    wind_entity: { main: true, base: "speed", kind: ["wind_speed"], yes: /wind ?speed|velocit\S* (del )?vento/, no: /gust|raffic|max|avg|average|media|10 ?m/ },
    direction_entity: { offer: true, kind: ["wind_direction"], yes: /wind (direction|bearing)|direzione/, no: /avg|average|media|10 ?m/ },
    max_entity: { base: "speed", kind: ["wind_speed"], must: true, yes: /(max|daily|giorn).*(gust|raffic)|(gust|raffic).*(max|daily|giorn)/ },
    gust_entity: { offer: true, base: "speed", kind: ["wind_speed"], must: true, yes: /gust|raffic/, no: /max|daily|giorn|10 ?m/ },
    pressure_entity: { base: "pressure", kind: ["pressure", "atmospheric_pressure"], yes: /(abs|rel|assolut|baro|air|atmo).*press|press.*(abs|rel|assolut|atmo)/, best: /abs|assolut/, no: /vpd|deficit|vapou?r|water|acqua|tyre|tire|boiler|caldaia/, unit: /^(hPa|mbar|mmHg|inHg|kPa|Pa)$/ },
  };

  /* ---- Wind ---- */
  const STEPS = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  const beaufort = (v) => STEPS.filter((s) => v >= s).length;
  const point = (deg, n = 8) => Math.round((((deg % 360) + 360) % 360) / (360 / n)) % n;
  /* 0 to 1, from still air to a storm. It drives everything that moves. */
  const push = (v) => clamp((v / 24) ** 0.72);
  /* The color of a wind speed in m/s, from a breath to a storm */
  const BLOW = [[0, "#d9f1fa"], [3, "#a5e3ee"], [6.5, "#5fcfd6"], [11, "#ffd45e"], [16, "#ff9550"], [22, "#f0525c"], [31, "#b3408f"]], blow = (v) => scale(BLOW, v);
  /* The petals tell four winds apart: up to 12, 29 and 50 km/h, and above */
  const CLASSES = [3.4, 8, 13.9], TONES = [2, 6.5, 11.5, 19].map(blow);
  /* The direction in the middle of a list, going around the circle */
  function meanDirection(list) {
    let x = 0, y = 0;
    for (const d of list) if (d !== null) { x += Math.sin(d * RAD); y += Math.cos(d * RAD); }
    return Math.hypot(x, y) <= 0.02 * list.length ? null : ((Math.atan2(x, y) / RAD) + 360) % 360;
  }
  /* The same for n equal slots between a and b */
  function directions(list, a, b, n) {
    const x = new Array(n).fill(0), y = new Array(n).fill(0), size = (b - a) / n;
    for (const q of list) if (q.t >= a && q.t <= b) { const i = Math.min(n - 1, Math.floor((q.t - a) / size)); x[i] += Math.sin(q.v * RAD); y[i] += Math.cos(q.v * RAD); }
    return x.map((v, i) => (Math.hypot(v, y[i]) < 1e-6 ? null : ((Math.atan2(v, y[i]) / RAD) + 360) % 360));
  }
  /* How long the wind blew from each of 16 directions, 0 to 1, weak winds first. Still air does not count. */
  function roseOf(dirs, speeds) {
    const out = Array.from({ length: 16 }, () => [0, 0, 0, 0]); let n = 0;
    dirs.forEach((d, i) => { const v = speeds[i]; if (d === null || (known(v) && v < 0.5)) return; out[point(d, 16)][known(v) ? CLASSES.filter((c) => v >= c).length : 0]++; n++; });
    return n ? out.map((l) => l.map((v) => v / n)) : null;
  }
  const sum = (l) => l.reduce((a, b) => a + b, 0);
  /* Is it picking up or easing? The last half hour against the two hours before. */
  function trendOf(list, now) {
    const a = range(list, now - 30 * MIN, now), b = range(list, now - 150 * MIN, now - 30 * MIN);
    if (!a || !b || Math.max(a.mean, b.mean) < 2) return 0;
    const k = (a.mean - b.mean) / Math.max(2, b.mean);
    return k > 0.22 ? 1 : k < -0.22 ? -1 : 0;
  }
  /* What a change of the pressure over 3 hours, in hPa, usually brings. A rule of thumb, not a forecast. */
  const comingOf = (d) => (d === null || Math.abs(d) < 1.6 ? "same" : d <= -5 ? "storm" : d < 0 ? "more" : "less");

  /* ---- Air that flows across the card, seen from above, in the true direction. It goes around the rose. ---- */
  class Air {
    constructor() { this.list = []; this.n = 0; this.t = 0; this.k = null; }
    /* Gusts come in soft waves between the wind and its strongest gust */
    beat(dt, wind, gust) {
      const to = push(wind), top = Math.max(to, push(gust)), swing = ease((Math.sin(this.t * 0.55) + Math.sin(this.t * 0.93 + 1.3) + Math.sin(this.t * 1.71 + 0.4)) / 2.4);
      this.t += dt;
      this.k = this.k === null ? to : lerp(this.k, lerp(to * 0.94, top, swing), clamp(dt * 1.6));
      return this.k;
    }
    draw(g, dt, { w, h, k, from, color, words, disc, still }) {
      const a = (from + 180) * RAD, speed = lerp(18, 330, k), many = Math.round(clamp(((w * h) / 1000) * lerp(0.6, 2.3, k), 40, 460)), reach = lerp(34, 190, k), PIECES = 15, PARTS = 5, edge = disc ? (disc.r + 5) ** 2 : 0;
      const field = (x, y) => {
        const b = a + 0.2 * Math.sin(x * 0.011 + y * 0.016 + this.t * 0.13) + 0.1 * Math.sin(x * 0.027 - y * 0.021 + 2 + this.t * 0.07); let u = Math.sin(b), v = -Math.cos(b);
        if (disc) { const dx = x - disc.x, dy = y - disc.y, q = Math.max(1, dx * dx + dy * dy), s = edge / Math.max(edge, q), into = (2 * s * (u * dx + v * dy)) / q; u = u * (1 + s) - into * dx; v = v * (1 + s) - into * dy; }
        return [u, v];
      };
      const born = (q, first) => { const i = ++this.n; q.x = lerp(-0.1, 1.1, hash(i * 1.7)) * w; q.y = lerp(-0.08, 1.08, hash(i * 2.3)) * h; q.age = first ? (still ? 0.3 + 0.4 * hash(i * 3.3) : hash(i * 3.3)) : 0; q.life = lerp(1.5, 3.2, hash(i * 4.1)); q.size = hash(i * 5.9) ** 1.8; return q; };
      while (this.list.length < many) this.list.push(born({}, true));
      this.list.length = many;
      /* Lines of the same strength are drawn together. Each one fades towards its tail. */
      const groups = Array.from({ length: 8 }, () => []);
      for (const q of this.list) {
        const [u, v] = field(q.x, q.y), fast = speed * lerp(0.7, 1.25, q.size); q.x += u * fast * dt; q.y += v * fast * dt; q.age += dt / q.life;
        if (q.age >= 1) born(q);
        if (disc && (q.x - disc.x) ** 2 + (q.y - disc.y) ** 2 < edge) continue;
        const show = Math.sin(clamp(q.age) * Math.PI) * lerp(0.36, 1, q.size) * lerp(0.26, 1, ease((q.y - words + 30) / 44)); if (show < 0.06) continue;
        const line = [[q.x, q.y]], step = (reach * lerp(0.7, 1.2, q.size)) / PIECES;
        for (let i = 0, x = q.x, y = q.y; i < PIECES; i++) { const [p, r] = field(x, y); x -= p * step; y -= r * step; line.push([x, y]); }
        groups[(q.size > 0.45 ? 4 : 0) + Math.min(3, Math.floor(show * 4))].push(line);
      }
      g.lineJoin = "round"; g.lineCap = "butt"; g.setLineDash([]); g.strokeStyle = color;
      groups.forEach((lines, i) => {
        if (!lines.length) return;
        g.lineWidth = i > 3 ? lerp(1.6, 2.2, k) : 1.1;
        for (let part = 0; part < PARTS; part++) {
          g.globalAlpha = (((i % 4) + 0.75) / 4) * 0.92 * (1 - (part + 0.35) / PARTS); g.beginPath();
          for (const l of lines) { g.moveTo(...l[part * 3]); for (let j = 1; j <= 3; j++) g.lineTo(...l[part * 3 + j]); }
          g.stroke();
        }
      });
      g.globalAlpha = 1;
    }
  }

  /* ---- The wind rose ---- */
  const spot = ({ x, y }, deg, d) => [x + d * Math.sin(deg * RAD), y - d * Math.cos(deg * RAD)];
  function face(g, o, { color, back }) {
    if (back) { g.fillStyle = back; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.fill(); }
    g.setLineDash([]); g.lineCap = "round"; g.lineWidth = 1;
    for (const k of [0.4, 0.7]) { g.strokeStyle = rgba(color, 0.14); g.beginPath(); g.arc(o.x, o.y, lerp(o.in, o.out, k), 0, TAU); g.stroke(); }
    g.strokeStyle = rgba(color, 0.5); g.lineWidth = 1.5; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.stroke();
    for (let i = 0; i < 16; i++) { const [a, b] = spot(o, i * 22.5, o.r), [c, d] = spot(o, i * 22.5, o.r - (i % 4 ? (i % 2 ? 3 : 4.5) : 7)); g.strokeStyle = rgba(color, i % 4 ? 0.4 : 0.9); g.lineWidth = i % 4 ? 1.1 : 1.8; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  }
  /* A petal for each direction: its area is the time the wind came from there, its colors how strong it was */
  function petals(g, o, rose, tones) {
    const top = Math.max(...rose.map(sum)), far = (v) => Math.sqrt(o.in ** 2 + (v / top) * (o.out ** 2 - o.in ** 2)), half = 9.2 * RAD;
    rose.forEach((parts, i) => {
      if (sum(parts) < 0.004) return;
      const a = (i * 22.5 - 90) * RAD; let done = 0;
      parts.forEach((v, j) => {
        if (v <= 0) return;
        const from = far(done), to = far(done + v); done += v;
        g.fillStyle = tones[j]; g.beginPath(); g.arc(o.x, o.y, to, a - half, a + half); g.arc(o.x, o.y, from, a + half, a - half, true); g.closePath(); g.fill();
      });
    });
  }
  /* How the direction turned: one arc for every step of time, the oldest in the middle, now at the rim */
  function trail(g, o, path, color) {
    const n = path.length, thick = (o.out + 3 - o.in - 2) / n;
    g.setLineDash([]); g.lineCap = "butt"; g.lineWidth = Math.max(1, thick - 1.4);
    path.forEach((q, i) => {
      if (!q) return;
      const k = (i + 0.5) / n, half = lerp(20, 13, k) * RAD, a = (q.d - 90) * RAD;
      g.strokeStyle = rgba(color(q.v), lerp(0.42, 1, k)); g.beginPath(); g.arc(o.x, o.y, o.in + 2 + thick * (i + 0.5), a - half, a + half); g.stroke();
    });
  }
  /* Where it comes from right now: a pointer at the rim that shivers with the gusts */
  function pointer(g, o, deg, color, edge) {
    const [ax, ay] = spot(o, deg, o.r - 5), side = 11.5, out = o.r + 18, a = deg * RAD, at = (d, s) => [o.x + d * Math.sin(a) + s * Math.cos(a), o.y - d * Math.cos(a) + s * Math.sin(a)];
    g.setLineDash([]); g.lineJoin = "round"; g.beginPath(); g.moveTo(ax, ay); g.lineTo(...at(out, side)); g.lineTo(...at(out - 6, 0)); g.lineTo(...at(out, -side)); g.closePath();
    g.strokeStyle = edge; g.lineWidth = 4; g.stroke(); g.fillStyle = color; g.fill();
  }

  class MaiHaWindCard extends WeatherCard {
    constructor() {
      super(); this._air = new Air();
      const line = document.createElement("div"); line.className = "fields"; line.id = "press"; this._$.scene.append(line); this._$.press = line;
    }
    setConfig(config) { this._air = new Air(); super.setConfig(config); }
    _unit() { const u = this._config.units; if (u !== "auto") return u; const s = this._unitOf(this._config.wind_entity); return SPEED[s] ? s : /^kt/i.test(s) ? "kn" : "km/h"; }
    _speed(v, bare) {
      if (!known(v)) return "-";
      const u = this._unit();
      if (u === "bft") return `${beaufort(v)}${bare ? "" : "\u00a0Bft"}`;
      const k = v * SPEED[u];
      return `${this._number(k, u === "m/s" && k < 10 ? 1 : 0)}${bare ? "" : `\u00a0${u}`}`;
    }
    /* In the unit of the sensor, as people know it */
    _press(v, bare) { const s = this._unitOf(this._config.pressure_entity), u = PRESSURE[s] ? s : "hPa", fine = /inHg|kPa|psi/.test(u); return known(v) ? `${this._number(v * PRESSURE[u], fine ? 2 : bare ? 1 : 0, false, true)}\u00a0${u}` : "-"; }
    want(now) {
      const c = this._config, from = now - c.window * HOUR;
      return [{ id: c.wind_entity, from }, { id: c.gust_entity, from }, { id: c.direction_entity, from, raw: true }, { id: c.pressure_entity, from: Math.max(from, now - 27 * HOUR) }];
    }

    model(now, tz) {
      const c = this._config, speed = this._get("wind_entity");
      if (!c.wind_entity) return null;
      const long = c.window > 48, from = now - c.window * HOUR, winds = this._list("wind_entity").filter((q) => q.t >= from), gusts = this._list("gust_entity").filter((q) => q.t >= from), dirs = this._list("direction_entity").filter((q) => q.t >= from);
      const gust = this._get("gust_entity"), dir = this._get("direction_entity"), v = speed || 0, calm = v < 0.3, n = Math.round(c.window * (long ? 2 : 6)), fine = c.window * (long ? 4 : 12);
      const ws = slots(winds, from, now, n), ds = directions(dirs, from, now, n), rose = roseOf(directions(dirs, from, now, fine), slots(winds, from, now, fine)), all16 = rose && rose.map(sum), main = rose ? all16.indexOf(Math.max(...all16)) * 22.5 : null, today = dayStart(now, tz);
      /* The trail has 12 to 16 rings, whatever the period */
      const steps = { 48: 16, 168: 14 }[c.window] || 12, td = directions(dirs, from, now, steps), tw = slots(winds, from, now, steps), path = td.map((d, i) => { return d === null || (known(tw[i]) && tw[i] < 0.3) ? null : { d, v: known(tw[i]) ? tw[i] : 0 }; });
      if (dir !== null && !calm) path[steps - 1] = { d: dir, v };
      const top = this._get("max_entity"), seen = range(gusts.length ? gusts : winds, today, now), max = Math.max(top ?? -1, seen ? seen.max.v : -1, gust ?? -1, v), all = range(winds, from, now);
      const time = new Intl.NumberFormat(this._lang(), { style: "unit", unit: long ? "day" : "hour", unitDisplay: "narrow" }).format(long ? c.window / 24 : c.window);
      const points = (d) => (d === null ? "" : this._raw(POINTS[point(d)])), vars = { gust: this._speed(gust), wind: this._speed(speed), from: points(dir), name: dir === null ? "" : NAMES[point(dir)], main: points(main), time };
      const way = trendOf(winds, now), detail = calm && main !== null ? "detail_calm" : dir === null ? (c.direction_entity ? "detail_none" : "") : way > 0 ? "detail_up" : way < 0 ? "detail_down" : "detail";
      const letters = this._raw("letters").split(" "), side = (d) => ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"][point(d, 16)].replace(/[NESW]/g, (x) => letters["NESW".indexOf(x)] || x);
      const value = { speed: this._speed(speed), gust: this._speed(gust), max: this._speed(max < 0 ? null : max), average: this._speed(all && all.mean), direction: dir === null ? "-" : `${side(dir)} ${Math.round(dir)}°`, main: main === null ? "-" : side(main), force: `${beaufort(v)}`, name: dir === null ? "-" : NAMES[point(dir)] };
      const id = { speed: c.wind_entity, gust: c.gust_entity, max: c.max_entity || c.gust_entity, average: c.wind_entity, direction: c.direction_entity, main: c.direction_entity, force: c.wind_entity, name: c.direction_entity };
      /* The pressure: where it was 3 hours ago says more than its value */
      const p = this._get("pressure_entity"), plist = p === null ? [] : this._list("pressure_entity"), old = around(plist, now - 3 * HOUR), change = known(old) && known(p) ? p - old : null, line = slots(plist, now - DAY, now, 48); if (known(p)) line[47] = p;
      vars.change = this._press(change === null ? null : Math.abs(change), true);
      const kmh = (gust || 0) * 3.6, strong = c.alert && gust !== null && kmh >= (+c.alert_from || 0) - 0.05, storm = kmh >= 89, drop = c.alert && change !== null && -change >= +c.drop_from, bar = (level, key) => ({ level, title: this._tr(`alert_title${key}`, vars), text: this._tr(`alert_msg${key}`, vars) });
      return {
        now, tz, from, long, speed: v, gust: gust === null ? v * 1.35 : gust, dir, calm, rose, path, ds, ws, gs: slots(gusts, from, now, n, "hi"), letters, here: dir === null ? null : [side(dir), `${Math.round(dir)}°`],
        press: p === null ? null : { line, change, tone: change !== null && change <= -1.6 ? "#ffb37a" : "#cfe6f5", cells: [{ label: this._raw("pressure"), value: this._press(p) }, null, { label: this._raw("soon"), value: this._raw(`soon_${comingOf(change)}`) }] },
        head: { title: this._raw(`force_${beaufort(v)}`), detail: detail && this._tr(detail, vars), num: this._speed(speed), of: gust === null ? "" : this._tr("gusts", { ...vars, gust: this._speed(gust, true) }), id: c.wind_entity, numId: c.gust_entity || c.wind_entity },
        cells: (c.fields || []).map((k) => ({ label: this._tr(`field_${k}`, vars), value: value[k], id: id[k] })),
        alert: strong ? bar(kmh >= 118 ? "purple" : storm ? "red" : kmh >= 75 ? "orange" : "yellow", storm ? "_storm" : "") : drop ? bar(-change >= 10 ? "orange" : "yellow", "_drop") : null,
      };
    }

    plan(m, { w, top, foot, plain }) {
      const c = this._config, round = c.layout !== "chart" && !!c.direction_entity, chart = c.layout !== "rose" || !round, labels = [];
      const r = Math.round(clamp(w * 0.25, 68, 122)), disc = round ? { x: w / 2, y: top + 22 + r, r, in: Math.round(r * 0.36), out: r - 9 } : null;
      const y0 = disc ? disc.y + r + (chart ? 36 : 30) : top + 34, high = chart ? 84 : 0, base = y0 + high, X = (t) => ((t - m.from) / (m.now - m.from)) * w;
      if (disc) {
        /* The pointer takes the place of a letter when the wind comes from there */
        m.letters.slice(0, 4).forEach((l, i) => { const off = m.dir === null || m.calm ? 180 : Math.abs(((m.dir - i * 90 + 540) % 360) - 180); if (off < 17) return; const [x, y] = spot(disc, i * 90, r + 13); labels.push({ x, y, text: l, on: `mid up${i ? "" : " on"}` }); });
        if (m.here) labels.push({ x: disc.x, y: disc.y - 7, text: m.here[0], on: `mid up here${m.here[0].length > 2 ? " long" : ""}` }, { x: disc.x, y: disc.y + 12, text: m.here[1], on: "mid up" });
      }
      /* Round numbers for the scale, in the unit of the card */
      const u = this._unit() === "bft" ? "km/h" : this._unit(), k = SPEED[u], tops = [...m.gs, ...m.ws].filter(known), peak = Math.max(...tops, m.gust, 5) * 1.12, step = [2, 5, 10, 20, 25, 50, 100].find((s) => (peak * k) / s <= 3.4) || 100, Y = (v) => base - (v / peak) * high, lines = [];
      let best = null;
      if (chart) {
        for (let v = step; Y(v / k) > y0 + 7; v += step) lines.push(Y(v / k));
        lines.forEach((y, i) => { labels.push({ x: 16, y, text: `${this._number(step * (i + 1))}${i ? "" : `\u00a0${u}`}`, on: "up pill" }); });
        const day = c.window > 48 ? 24 : c.window > 24 ? 12 : c.window < 24 ? 3 : 6;
        labels.push(...this._hours(m.from, m.now, X, base + 31, m.tz, day, m.now).map((q) => (m.long && !/ on/.test(q.on) ? { ...q, text: this._day(m.from + (q.x / w) * (m.now - m.from), m.tz, { weekday: "short" }) } : q)));
        /* The strongest gust gets its number */
        const i = m.gs.reduce((b, v, j) => (known(v) && (b < 0 || v > m.gs[b]) ? j : b), -1);
        if (i >= 0 && m.gs[i] * 3.6 >= 8) { const x = X(m.from + ((i + 0.5) / m.gs.length) * (m.now - m.from)); if (x > 74) { best = { x: Math.min(x, w - 5), y: Y(m.gs[i]) }; labels.push({ x: clamp(x, 90, w - 22), y: best.y - 14, text: this._speed(m.gs[i], true), on: "mid up on" }); } }
      }
      const below = m.press ? 58 : 0, body = base + (chart ? 57 : 14) + (foot || (chart ? 2 : -14)), sun = this._sun.height;
      return { h: body + below, below, body, y0, base, high, peak, X, Y, lines, labels, disc, chart, best, sky: skyAt(sun), dark: ease((-sun - 2) / 8), plain, top };
    }

    _update() {
      super._update();
      const v = this._view, $ = this._$.press, p = v && v.m.press;
      $.hidden = !p;
      if (!p) return;
      $.classList.toggle("small", this._width < 345);
      put($, p.cells.map((q) => (q ? `<div data-e="${esc(this._config.pressure_entity)}" role="button" tabindex="0"><span>${esc(q.label)}</span>${esc(q.value)}</div>` : "<div></div>")).join(""));
      /* The line of the pressure takes the room between its two values */
      const wide = $.children[1].offsetWidth, x = $.offsetLeft + $.children[1].offsetLeft, half = Math.min(56, wide / 2 - 10), mid = clamp(this._width / 2, x + 10 + half, x + wide - 10 - half);
      this._line = half > 12 ? [mid - half, mid + half] : null;
      this._paint(0);
    }

    draw(g, v, dt) {
      const { w, h, m, base, X, Y, plain, disc } = v, A = this._air, still = this._stillNow(), ink = plain ? this._ink : "#ffffff", ground = plain ? this._paper : groundOf(v.sky[0]), k = A.beat(dt, m.speed, m.gust);
      const n = m.ws.length, at = (i) => X(m.from + ((i + 0.5) / n) * (m.now - m.from)), edge = (list) => list.map((p) => p.map(([x, y], i) => (i === 0 && x < 12 ? [-2, y] : i === p.length - 1 && x > w - 12 ? [w + 2, y] : [x, y])));
      const speeds = edge(pieces(m.ws, at, Y)), gusts = edge(pieces(m.gs, at, Y));

      if (!plain) { paintSky(g, w, base, [mix(v.sky[0], "#0a2238", 0.16), mix(v.sky[0], v.sky[1], 0.5)]); stars(g, w, v.top + 40, v.dark * 0.8, this._clock); }
      if (!m.calm) A.draw(g, dt, { w, h: base, k, from: m.dir === null ? 270 : m.dir, color: plain ? mix(this._paper, "#2f9fc4", 0.75) : "#ffffff", words: v.top - 12, disc, still });

      if (disc) {
        const deep = plain ? this._paper : mix(v.sky[0], "#04101f", 0.5), tones = plain ? ["#9fd6e6", "#36a6bd", "#e0a21b", "#d8583c"] : TONES;
        face(g, disc, { color: ink, back: plain ? this._paper : rgba(deep, 0.62) });
        if (this._config.rose === "trail") trail(g, disc, m.path, (s) => (plain ? tones[CLASSES.filter((q) => s >= q).length] : blow(s))); else if (m.rose) petals(g, disc, m.rose, tones);
        if (!m.here) dot(g, disc.x, disc.y, 3, rgba(ink, 0.7));
        if (m.dir !== null && !m.calm) pointer(g, disc, m.dir + (still ? 0 : 6 * k * Math.sin(A.t * (1.1 + 2.4 * k)) + 3 * Math.sin(A.t * 0.7)), ink, plain ? this._paper : rgba(deep, 0.55));
      }

      if (v.chart) {
        /* The wind in the color of its strength, the gusts as a veil above it */
        const fill = g.createLinearGradient(0, base - v.high, 0, base); for (let i = 0; i <= 8; i++) fill.addColorStop(i / 8, plain ? rgba(mix("#2f9fc4", "#d8583c", clamp((v.peak * (1 - i / 8) - 8) / 12)), 0.42) : rgba(blow(v.peak * (1 - i / 8)), 0.94));
        if (plain) { g.fillStyle = this._paper; fillUnder(g, gusts, base + 1); }
        g.fillStyle = plain ? rgba(ink, 0.08) : rgba("#ffffff", 0.24); fillUnder(g, gusts, base + 1);
        g.strokeStyle = rgba(ink, plain ? 0.18 : 0.26); g.lineWidth = 1; g.setLineDash([2, 4]); for (const y of v.lines) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } g.setLineDash([]);
        g.fillStyle = fill; fillUnder(g, speeds, base + 1);
        stroke(g, gusts, rgba(ink, plain ? 0.45 : 0.72), 1.2); stroke(g, speeds, plain ? "#2f9fc4" : "#ffffff", 2.2);
        if (v.best) dot(g, v.best.x, v.best.y, 2.8, ink);
      }
      g.fillStyle = ground; g.fillRect(0, base, w, h - base + 2);
      g.fillStyle = rgba(ink, plain ? 0.25 : 0.42); g.fillRect(0, base - 0.5, w, 1);

      /* Arrows along the hours: which way it was blowing, and how hard */
      if (v.chart) {
        const every = Math.max(1, Math.round(n / Math.max(5, Math.floor(w / 30)))), y = base + 16;
        for (let i = Math.floor(every / 2); i < n; i += every) {
          const d = m.ds[i], x = at(i);
          if (d === null || x < 14 || x > w - 14) continue;
          const s = m.ws[i] || 0, size = lerp(5.5, 11, push(s)), a = (d + 180) * RAD, q = (b, l) => [x + l * Math.sin(a + b), y - l * Math.cos(a + b)];
          g.fillStyle = s < 0.5 ? rgba(ink, 0.3) : plain ? ink : blow(s); g.beginPath(); g.moveTo(...q(0, size)); g.lineTo(...q(2.45, size)); g.lineTo(...q(Math.PI, size * 0.3)); g.lineTo(...q(-2.45, size)); g.closePath(); g.fill();
        }
      }

      /* The last 24 hours of the pressure, no more than a hint */
      if (m.press) {
        const y0 = v.body + 11, high = 24, [a, b] = this._line || [0, 0], all = m.press.line.filter(known), lo = Math.min(...all), size = Math.max(4, Math.max(...all) - lo), mid = lo + (Math.max(...all) - lo) / 2, P = pieces(m.press.line, (i) => lerp(a, b, i / 47), (q) => y0 + high / 2 - ((q - mid) / size) * high);
        g.fillStyle = rgba(ink, 0.16); g.fillRect(16, v.body, w - 32, 1);
        if (b) stroke(g, P, plain ? rgba(ink, 0.55) : rgba(m.press.tone, 0.9), 1.8);
        if (b && P.length) { const e = P[P.length - 1], [x, y] = e[e.length - 1]; dot(g, x, y, 3, plain ? ink : m.press.tone); }
      }
    }
  }

  MaiHaWindCard.spec = {
    tag: "mai-ha-wind-card", card: CARD,
    /* The line about the next days, and the forecast on the back: src/forecast.js */
    focus: { about: "wind", floor: floorOf, units: (card) => ({ wind_units: card._unit() }) },
    texts: TEXTS, groups: GROUPS, editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: SENSORS,
    form: (p, c, ready) => [
      p.group("_sensors", "mdi:weather-windy", ["wind_entity", "gust_entity", "direction_entity", "max_entity", "pressure_entity"].map(p.sensor), !ready),
      p.group("_look", "mdi:palette-outline", [p.choice("rose"), p.grid(p.choice("window"), p.choice("layout"), p.choice("look"), p.choice("motion"), p.choice("units"), p.choice("language"))], ready),
      p.group("_show", "mdi:format-list-bulleted", [p.many("fields")]),
      p.group("_alert", "mdi:alert-outline", [p.toggle("alert"), p.grid(p.number("alert_from", 10, 200, 1, "km/h"), p.number("drop_from", 1, 20, 0.5, "hPa")), p.choice("alert_color", true)]),
    ],
  };
  register(MaiHaWindCard, { beaufort, point, push, roseOf, meanDirection, directions, trendOf, comingOf, Air, NAMES });
}

/*
 * Elements - Forecast
 * The next days from the weather service in your Home Assistant, and the chosen day hour by hour.
 * With `focus` it is about one thing only. That is also what the other cards have on their back.
 */
{
  const { TEXTS, EDITOR, CARD } = wordsOf("forecast"), WINDS = wordsOf("wind").TEXTS, { SNOW, STORM, LINE } = Forecast;
  const OPTIONS = {
    look: ["landscape", "rows", "plain"], focus: ["all", "temperature", "wind", "rain", "sun", "moon", "lightning", "plants"], motion: MOTIONS, language: LANGUAGES,
    units: ["auto", "C", "F"], wind_units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], rain_units: ["auto", "mm", "in"],
  };
  const DEFAULTS = { look: "landscape", focus: "all", days: 7, hours: true, motion: "full", language: "auto", units: "auto", wind_units: "auto", rain_units: "auto", show_header: true };

  /* The texts that can be changed. `next`, `back`, line_temperature and line_water belong to the last line of the other cards. */
  const GROUPS = {
    rain: ["rain_from", "rain_until", "rain_day", "snow_from", "snow_until", "snow_day", "dry", "dry_days", "dry_until", "rain_total", "rain_most", "rain_chance"],
    temperature: ["much_warmer", "warmer", "same", "colder", "much_colder", "up_to", "diff_more", "diff_less", "diff_same", "warmest", "coldest", "all_more", "all_less", "all_same"],
    wind: ["wind_storm", "wind_strong", "wind_most", "wind_calm", "gusts", "winds"],
    sun: ["sun_day", "sun_some", "sun_none", "sun_most", "sun_no", "line_sun", "uv_up"],
    moon: ["night_clear", "night_some", "night_cloudy", "night_best", "night_first", "nights"],
    lightning: ["storm_day", "storm_time", "storm_none", "storm_days"],
    plants: ["frost_day", "frost_maybe", "frost_low", "water_none", "water_rain"],
    values: Object.keys(TEXTS.en).filter((k) => k.startsWith("field_")),
    words: ["today", "tomorrow", "tonight", "on", "sun_hours", "wait", "none"],
  };
  /* The ones a card can use depend on what it is about */
  const SAYS = { all: ["rain", "temperature"], plants: ["plants", "rain"], lightning: ["lightning", "wind"] };

  /* For each focus: the room under the horizon, what the hours can't do without, and the values of a day that has no hours */
  const KINDS = {
    all: { under: 78, needs: "temp", facts: ["rain", "chance", "gust", "sun", "uv", "dir"] },
    temperature: { under: 12, needs: "temp", facts: ["high", "low", "sun", "rain", "gust", "cloud"] },
    wind: { under: 52, needs: "wind", facts: ["wind", "gust", "dir", "high", "low", "rain"] },
    rain: { under: 12, needs: "rain", facts: ["rain", "chance", "gust", "high", "low", "sun"] },
    sun: { under: 12, needs: "cloud", facts: ["sunrise", "sunset", "long", "sun", "uv", "cloud"] },
    moon: { under: 30, needs: "cloud", facts: ["moonrise", "moonset", "lit", "dark", "light", "clear"] },
    lightning: { under: 52, needs: "wind", facts: ["rain", "chance", "gust", "high", "low", "wind"] },
    plants: { under: 70, needs: "temp", facts: ["rain", "chance", "low", "high", "sun", "gust"] },
  };
  const WARM = ["all", "temperature", "plants"], BLOWS = ["wind", "lightning"], GROUND = { rain: "#0a2f45", plants: "#33201a", moon: "#0a1024" };
  const NIGHT = ["#0a0f26", "#1c2550"], SUN = "#ffd45a", COLD = "#bfe6ff", SIGNS = 60, HOURS = 142;

  const PART = `
  .days{position:absolute;left:0;right:0;z-index:2;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);padding:0 8px}
  .days button,.list button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .days button{display:flex;flex-direction:column;align-items:center;padding-top:7px;border-radius:10px;font-size:13px;line-height:18px}
  .days button[aria-pressed=true]{background:rgba(255,255,255,.15);font-weight:500}.plain .days button[aria-pressed=true]{background:color-mix(in srgb,currentColor 8%,transparent)}
  .days button:focus-visible,.list button:focus-visible{outline:2px solid #8fe0f5;outline-offset:-2px}
  .scene svg .c{fill:#fff}.scene svg .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}.plain svg .c{fill:#a9b7c4}.plain svg .l{stroke:#8d9dab}.plain svg .m{fill:#8f9bd8}
  .list{position:absolute;left:0;right:0;z-index:2}
  .list button{display:grid;grid-template-columns:60px 28px 66px 36px minmax(36px,1fr) 42px;align-items:center;width:100%;padding:0 16px;font-size:14px;line-height:20px;font-variant-numeric:tabular-nums}
  .list.one button{grid-template-columns:60px 28px 62px minmax(36px,1fr) 76px}
  .list button[aria-pressed=true]{background:rgba(255,255,255,.12)}.plain .list button[aria-pressed=true]{background:color-mix(in srgb,currentColor 8%,transparent)}
  .list b{font-weight:500}.list .r{color:#8fe0f5;padding-left:9px;font-size:13px;white-space:nowrap}.list .r svg{width:7px;height:6px;margin-right:4px;fill:currentColor;vertical-align:1px}.list .n{text-align:right;font-weight:500;white-space:nowrap}.list .lo{opacity:.8;font-weight:400;padding-right:9px}
  .list i{position:relative;height:7px;border-radius:4px;background:rgba(255,255,255,.16)}.list i s{position:absolute;top:0;bottom:0;border-radius:4px}
  .over .sm{font-size:11px}
  .back{height:100%;display:flex;flex-direction:column;box-sizing:border-box}.back .scene{flex:1 1 auto}.last{flex:none}.last .from{font-size:12px;opacity:.8}
  `;

  /* ---- Shapes ---- */
  /* A line through every point that never overshoots (Fritsch-Carlson). Works in both directions. */
  function smooth(g, p, on) {
    const n = p.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] || 0 : i === n - 1 ? d[n - 2] || 0 : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
    if (on) g.lineTo(p[0][0], p[0][1]); else g.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n; i++) { const h = (p[i][0] - p[i - 1][0]) / 3; g.bezierCurveTo(p[i - 1][0] + h, p[i - 1][1] + m[i - 1] * h, p[i][0] - h, p[i][1] - m[i] * h, p[i][0], p[i][1]); }
  }
  function area(g, p, base, color) { if (p.length < 2) return; g.fillStyle = color; g.beginPath(); smooth(g, p); g.lineTo(p[p.length - 1][0], base); g.lineTo(p[0][0], base); g.closePath(); g.fill(); }
  function trace(g, p, color, width) { if (p.length < 2) return; g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = "round"; g.beginPath(); smooth(g, p); g.stroke(); }
  /* Points to where the wind goes, like on the wind card */
  function arrow(g, x, y, from, r, color) {
    g.save(); g.translate(x, y); g.rotate((from + 180) * RAD); g.fillStyle = color; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.72, r * 0.8); g.lineTo(0, r * 0.38); g.lineTo(-r * 0.72, r * 0.8); g.closePath(); g.fill(); g.restore();
  }
  /* A flat bolt with its foot at x, y */
  function bolt(g, x, y, h, color) {
    const k = h / 100; g.fillStyle = color; g.beginPath();
    [[14, -100], [-22, -44], [0, -44], [-12, 0], [26, -60], [4, -60], [30, -100]].forEach(([a, b], i) => (i ? g.lineTo(x + a * k, y + b * k) : g.moveTo(x + a * k, y + b * k)));
    g.closePath(); g.fill();
  }
  /* The moon in its phase: age 0 is new, 180 is full. South of the equator it stands the other way around. */
  function disc(g, x, y, r, age, south) {
    const k = Math.cos(age * RAD);
    g.fillStyle = "#3a4478"; g.beginPath(); g.arc(x, y, r + 0.8, 0, TAU); g.fill();
    g.save(); g.translate(x, y); if ((age < 180) === south) g.scale(-1, 1);
    g.fillStyle = "#f3f1e4"; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0); g.fill(); g.restore();
  }

  class MaiHaForecastCard extends WeatherCard {
    constructor() {
      super(); this._picked = null;
      const style = document.createElement("style"); style.textContent = PART; this.shadowRoot.append(style);
      for (const k of ["days", "list"]) {
        const d = document.createElement("div"); d.className = k; this._$.scene.append(d); this._$[k] = d;
        d.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) this._choose(+b.dataset.i); });
        /* These are real buttons: the keys of the card around them would get in their way */
        d.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") e.stopPropagation(); });
      }
    }
    static getStubConfig(hass) { return withWeather(hass, {}); }
    disconnectedCallback() { super.disconnectedCallback(); clearTimeout(this._later); }

    /* On the back of another card: as high as its front, with a line that leads back */
    asBack(go) { this.last = lastLine(this.shadowRoot, go); this._$.card.classList.add("back"); this._$.card.append(this.last); }
    _sized(w, h) { if (w && (w !== this._width || (this.last && h !== this._high))) { this._width = w; this._high = h; this._update(); } }
    /* The front may be about another place than the home */
    get _tz() { return (this.place && this.place.tz) || super._tz; }
    get _spot() { const p = this.place || {}, h = this._hass.config || {}; return { lat: p.lat ?? h.latitude, lon: p.lon ?? h.longitude }; }
    get _sun() { const { lat, lon } = this._spot; return known(lat) ? sunAt(this._now, lat, lon) : { height: 30, azimuth: 180 }; }
    get _count() { return clamp(Math.round(+this._config.days) || 7, 2, 16); }
    want() { return []; }

    /* A chosen day stays for a few minutes, then it is the day of the headline again */
    _choose(i) { this._picked = i; clearTimeout(this._later); this._later = setTimeout(() => { this._picked = null; this._update(); }, 5 * MIN); this._update(); }

    model(now, tz) {
      const c = this._config, F = this._forecast, f = c.focus, id = c.weather_entity, { lat, lon } = this._spot;
      if (!id) return null;
      const say = (this._say = new Say(this._hass, c, F.state, tz)), D = F.days(now, tz, this._count);
      if (!D.some((d) => d.i)) return { days: [], waiting: F.waiting, head: { id, title: say.raw(F.waiting ? "wait" : "none") } };
      const next = (d) => D.find((q) => q.i === d.i + 1), night = (d) => Heaven.night(d, next(d), lat, lon), sky = (d) => Heaven.day(d, lat, lon), told = foretell(f, { days: D, say, now, lat, lon, narrow: this._width < 350 }), sel = D.find((d) => d.i === this._picked) || told.day;
      const num = { all: () => say.temp(sel.hi), wind: () => say.speed(sel.gust ?? sel.wind), rain: () => (known(sel.rain) ? say.water(sel.rain) : say.percent(sel.chance)), sun: () => { const s = sky(sel); return s ? say.hours(s.sun ?? s.long) : "-"; }, moon: () => { const q = night(sel); return q ? say.percent((q.clear ?? q.lit) * 100) : "-"; } };
      num.temperature = num.all; num.plants = () => (sel.lo <= 2 ? say.temp(sel.lo) : num.rain()); num.lightning = num.wind;
      const m = { now, tz, days: D, sel, at: D.indexOf(sel), night, sky, head: { ...told, id, num: num[f](), of: f === "moon" && !sel.i ? say.raw("tonight") : say.day(sel) } };
      m.hours = c.hours ? this._hoursOf(m, f) : null;
      if (c.hours && !m.hours) m.cells = this._facts(m, f);
      return m;
    }
    /* The hours of the chosen day, when the service knows them. For the moon it is the night that follows. */
    _hoursOf({ days, sel, night, sky }, f) {
      if (f === "moon") { const n = night(sel), all = days.filter((d) => d.i === sel.i || d.i === sel.i + 1).flatMap((d) => d.hours).filter((q) => n && known(q.cloud) && q.t >= n.set - HOUR && q.t <= n.rise + HOUR); return n && all.length >= Math.min(8, (n.rise - n.set) / HOUR - 1) ? all : null; }
      if (f === "sun") { const s = sky(sel), all = s && s.rise ? sel.hours.filter((q) => known(q.cloud) && q.t >= s.rise - HOUR && q.t <= s.set + HOUR) : []; return all.length >= (sel.i ? Math.min(8, s.long - 1) : 2) ? all : null; }
      const need = KINDS[f].needs, all = sel.hours.filter((q) => known(q[need]) || (need === "wind" && known(q.gust)));
      return all.length >= (sel.i ? 18 : 4) ? all : null;
    }
    /* Six values about the day for services without its hours */
    _facts({ sel: d, night, sky }, f) {
      const say = this._say, n = f === "moon" ? night(d) || {} : {}, s = sky(d) || {}, point = known(d.dir) ? WINDS[say.lang][["n", "ne", "e", "se", "s", "sw", "w", "nw"][Math.round((((d.dir % 360) + 360) % 360) / 45) % 8]] : null, of = (v, make) => (known(v) ? make(v) : null), time = (v) => say.time(v), percent = (v) => say.percent(v), temp = (v) => say.temp(v), speed = (v) => say.speed(v);
      const all = {
        high: temp(d.hi), low: temp(d.lo), rain: of(d.rain, (v) => say.water(v)), chance: of(d.chance, percent), wind: of(d.wind, speed), gust: of(d.gust, speed), dir: point, sun: of(s.sun, (v) => say.hours(v)), uv: of(d.uv, (v) => say.number(v)), cloud: of(d.cloud, percent),
        sunrise: of(s.rise, time), sunset: of(s.set, time), long: of(s.long, (v) => say.hours(v)), moonrise: of(n.moonrise, time), moonset: of(n.moonset, time), lit: of(n.lit, (v) => percent(v * 100)), dark: of(n.from, time), light: of(n.to, time), clear: of(n.clear, (v) => percent(v * 100)),
      };
      const keys = [...new Set([...KINDS[f].facts, "high", "low", "rain", "wind", "cloud"])].filter((k) => all[k] !== null).slice(0, 6);
      return keys.map((k) => ({ label: say.raw(`field_${k}`), value: all[k] }));
    }

    plan(m, { w, top, plain }) {
      const c = this._config, say = this._say, f = c.focus, D = m.days, n = D.length, rows = c.look === "rows", fill = this.last ? (this._$.card.clientHeight || this._high || 400) - LINE : 0, labels = [], y0 = top + 6, row = 38;
      const height = f === "moon" ? -20 : this._sun.height, [high, low] = f === "moon" ? NIGHT : skyAt(height), sky = [high, mix(low, high, 0.5)], ground = plain ? this._paper : GROUND[f] || groundOf(high), dark = ease((-height - 2) / 8);
      const under = KINDS[f].under + ((f === "rain" && D.some((d) => known(d.chance))) || (f === "sun" && D.some((d) => d.uv >= 1)) ? 18 : 0), v = { f, rows, plain, sky, ground, dark, labels, top, y0, row, n, under, line: null };
      let chart = f === "all" ? 122 : 116, zone = c.hours && (n || m.waiting) ? HOURS : 0;
      const total = () => y0 + (rows ? row * (n || this._count) + 8 : SIGNS + chart + under) + (zone || 6);
      if (!n && !m.waiting) return { ...v, h: fill || top + 24 };
      if (fill) {
        if (zone && total() > fill + 40) { zone = 0; m.hours = m.cells = null; this._$.fields.hidden = true; }
        const free = fill - total();
        if (zone) { const z = clamp(free * 0.42, -22, 120); zone += z; chart += free - z; } else chart = Math.max(48, chart + free);
      }
      const cw = (w - 16) / (n || 1), X = (i) => 8 + (i + 0.5) * cw, cy = y0 + SIGNS, base = cy + chart, small = cw < 40 ? "sm " : "", every = cw < 21 ? 2 : 1;
      Object.assign(v, { cw, X, cy, base, chart, h: Math.round(fill || total()), below: zone ? Math.max(0, (zone - HOURS) / 2) : 0 });
      if (!n) return v;
      /* A label for every day, or for every second one when they would touch */
      const each = (make) => D.forEach((d, i) => { if (i % every === 0) [].concat(make(d, i) || []).forEach((q) => labels.push({ x: X(i), ...q, on: `${small}mid up ${q.on || ""}` })); });
      const wet = (d) => (d.rain || 0) >= 0.1, blow = (d) => d.gust ?? d.wind ?? 0;
      /* On a steep slope a number moves a little further away from its line */
      const lean = (get, i) => Math.min(13, (Math.abs(v.Y(get(D[i + 1] || D[i])) - v.Y(get(D[i - 1] || D[i]))) / cw) * 5);
      if (!rows) {
        if (WARM.includes(f)) {
          const lo = Math.min(...D.map((d) => d.lo)), hi = Math.max(...D.map((d) => d.hi)), size = Math.max(8, hi - lo), room = chart - 50;
          v.Y = (t) => cy + 23 + room / 2 - ((t - (hi + lo) / 2) / size) * room; v.lo = lo; v.hi = hi;
          each((d, i) => [{ y: Math.max(cy + 6, v.Y(d.hi) - 12 - lean((q) => q.hi, i)), text: say.temp(d.hi), on: "on" }, { y: Math.min(base - 8, v.Y(d.lo) + 13 + lean((q) => q.lo, i)), text: say.temp(d.lo), ...(f === "plants" && d.lo <= 1 ? { on: "on", color: plain && inkOn(this._paper) !== "#ffffff" ? "#2b76a5" : COLD } : {}) }]);
        }
        if (BLOWS.includes(f)) {
          const t = Math.max(9, ...D.map(blow)); v.Y = (q) => base - (q / t) * (chart - 30) * (f === "wind" ? 1 : 0.62); v.tall = chart - 36;
          each((d, i) => {
            const q = [], storm = f === "lightning" && Forecast.stormOf(d);
            if (known(d.gust ?? d.wind)) q.push({ y: storm ? base - v.tall - 14 : Math.max(cy + 9, v.Y(blow(d)) - 11 - lean(blow, i)), text: say.speed(blow(d), true), on: storm ? "on" : f === "wind" ? "" : "dim" });
            if (f === "wind" && known(d.wind)) q.push({ y: base + 36, text: say.speed(d.wind, true), on: "on" });
            if (f === "lightning") q.push({ y: base + 36, text: wet(d) ? say.water(d.rain, true) : "\u2013", on: wet(d) ? "on" : "dim" });
            return q;
          });
        }
        if (f === "rain" || f === "all" || f === "plants") {
          /* A service without amounts shows how likely it is */
          const sums = D.some((d) => known(d.rain)), amount = (d) => (sums ? d.rain || 0 : (d.chance || 0) / 10), t = Math.max(sums ? 8 : 10, ...D.map(amount)), deep = { rain: chart - 28, all: 30, plants: 40 }[f];
          v.amount = amount; v.deep = (q) => Math.sqrt(q / t) * deep;
          each((d) => {
            const r = amount(d) >= 0.1, text = !r ? "\u2013" : sums ? say.water(d.rain, true) : say.percent(d.chance);
            return [{ y: f === "rain" ? base - v.deep(amount(d)) - 12 : base + deep + 13, text, on: r ? "on" : "dim" }, ...(f === "rain" && sums && known(d.chance) ? [{ y: base + 17, text: say.percent(d.chance), on: "dim" }] : [])];
          });
        }
        if (f === "all") each((d) => known(d.wind) && { x: X(D.indexOf(d)) + (known(d.dir) ? 6 : 0), y: base + 65, text: say.speed(d.wind, true) });
        if (f === "sun") {
          const S = D.map(m.sky); v.long = Math.max(1, ...S.map((s) => (s ? s.long : 0))); v.peak = Math.max(1, ...S.map((s) => (s ? Heaven.clear(s.best) : 0)));
          each((d, i) => [{ y: cy + 8, text: S[i] && known(S[i].sun) ? say.hours(S[i].sun) : "\u2013", on: "on" }, ...(known(d.uv) && under > 20 ? [{ y: base + 17, text: cw < 38 ? say.number(d.uv) : `UV ${say.number(d.uv)}`, on: "dim" }] : [])]);
        }
        if (f === "moon") {
          v.R = Math.min(13, cw * 0.32); v.Y = (q) => base - v.R - 6 - (q ?? 0.5) * (chart - 2 * v.R - 30);
          each((d) => { const q = m.night(d); return q ? [...(known(q.clear) ? [{ y: v.Y(q.clear) - v.R - 11, text: say.percent(q.clear * 100), on: "on" }] : []), ...(q.moonrise && cw > (say.time(q.moonrise).length > 5 ? 58 : 44) ? [{ x: X(D.indexOf(d)) + 5, y: base + 17, text: say.time(q.moonrise), on: "dim", rise: X(D.indexOf(d)) - (say.time(q.moonrise).length > 5 ? 23 : 16) }] : [])] : null; });
        }
      }
      if (zone) this._zone(m, v, w, v.h - zone, zone);
      return v;
    }

    /* The lower part: the hours of the chosen day, or its values */
    _zone(m, v, w, y, zone) {
      const say = this._say, f = v.f, d = m.sel, L = v.labels, H = m.hours, name = f === "moon" && !d.i ? say.raw("tonight") : say.name(d.from + 12 * HOUR, { weekday: "long", day: "numeric", month: "long" }), sky = say.sky(f === "moon" ? (m.night(d) || {}).cond : d.cond);
      v.line = y;
      L.push({ x: 16, y: y + 19, text: name[0].toUpperCase() + name.slice(1), on: "up on" });
      if (sky && w > 340) L.push({ x: w - 16, y: y + 19, text: sky, on: "end up dim" });
      if (!H) return;
      const y1 = y + 34, base = y + zone - 30, high = base - y1, mid = (q) => q.t + HOUR / 2, best = (get, sign = 1) => H.reduce((a, b) => (get(b) * sign > get(a) * sign ? b : a)), at = (x, room = 24) => clamp(x, room, w - room), hour = (t) => { const text = say.time(t, f !== "sun" && f !== "moon"); L.push({ x: at(q.x(t), text.length > 5 ? 36 : 28), y: base + 7, text, on: "mid dim" }); };
      const q = (v.hours = { y: y1, base, high, H, from: d.from, to: d.to, x: (t) => ((t - q.from) / (q.to - q.from)) * w, wet: Math.max(2, ...H.map((k) => k.rain || 0)) });
      if (f === "sun" || f === "moon") {
        const s = f === "sun" ? m.sky(d) : m.night(d), a = f === "sun" ? s.rise : s.set, b = f === "sun" ? s.set : s.rise, more = Math.max(HOUR, (b - a) * 0.09), { lat, lon } = this._spot;
        q.from = a - more; q.to = b + more;
        if (f === "sun") { q.y2 = (t, k = 1) => base - (Heaven.clear(Heaven.sun(t, lat, lon)) / Math.max(1, Heaven.clear(s.best))) * k * (high - 6); for (const t of [a, s.noon, b]) hour(t); }
        else {
          const up = (t) => Heaven.moon(t, lat, lon).height, step = (q.to - q.from) / 60, list = Array.from({ length: 61 }, (_, i) => up(q.from + i * step)), peak = Math.max(20, ...list);
          q.way = list.map((k, i) => (k > -0.8 ? [(i / 60) * w, base - (Math.max(0, k) / peak) * (high - 20)] : null)); q.age = s.age;
          const set = [s.moonrise, s.moonset].filter((t) => t && t > q.from && t < q.to), clear = set.every((t) => Math.abs(q.x(t) - q.x(s.mid)) > 50);
          for (const t of set) hour(t);
          if (clear) hour(s.mid);
        }
        return;
      }
      if (WARM.includes(f)) {
        const lo = Math.min(...H.map((k) => k.temp)), hi = Math.max(...H.map((k) => k.temp)), size = Math.max(6, hi - lo); q.lo = lo; q.hi = hi; q.y2 = (t) => base - 14 - ((t - lo) / size) * (high - 34);
        for (const k of new Set([best((k) => k.temp), best((k) => k.temp, -1)])) L.push({ x: at(q.x(mid(k))), y: q.y2(Math.max(...H.filter((o) => Math.abs(o.t - k.t) <= 2.5 * HOUR).map((o) => o.temp))) - 12, text: say.temp(k.temp), on: "mid up on" });
      } else if (BLOWS.includes(f)) {
        const g = (k) => k.gust ?? k.wind, k = best(g); q.y2 = (t) => base - (t / Math.max(9, g(k))) * (high - 20);
        L.push({ x: at(q.x(mid(k))), y: q.y2(g(k)) - 11, text: say.speed(g(k)), on: "mid up on" });
      } else {
        const k = best((o) => o.rain || 0); q.y2 = (r) => base - Math.max(2, Math.sqrt(r / q.wet) * (high - 18));
        L.push((k.rain || 0) >= 0.05 ? { x: at(q.x(mid(k))), y: q.y2(k.rain) - 11, text: say.water(k.rain), on: "mid up on" } : { x: w / 2, y: base - high / 2, text: say.text("dry", { when: say.when(d) }), on: "mid up dim" });
      }
      for (const h of [6, 12, 18]) hour(d.from + (h / 24) * (d.to - d.from));
    }

    _update() {
      const root = this.shadowRoot, held = root.activeElement && root.activeElement.dataset && root.activeElement.dataset.i;
      super._update();
      const v = this._view, $ = this._$, ok = !!v && v.n > 0, say = this._say;
      if (!v) { if (this.last && this._hass && this._config) this.last.paint("", this._raw("back"), "", this._width); return; }
      $.days.hidden = !ok || v.rows; $.list.hidden = !ok || !v.rows; $.scene.style.background = v.plain ? "" : v.ground;
      if (this.last) { const a = (this._forecast.state || {}).attributes || {}; this.last.paint(`<span class="say from">${esc(a.attribution || a.friendly_name || "")}</span>`, say.raw("back"), v.plain ? "" : v.ground, this._width); }
      if (!ok) return;
      const m = v.m, f = v.f, short = (d, narrow) => (d.i === 0 && !narrow ? say.raw(f === "moon" ? "tonight" : "today") : say.name(d.from + 12 * HOUR, { weekday: v.cw < 34 && !v.rows ? "narrow" : "short" })), up = (s) => s[0].toUpperCase() + s.slice(1), cond = (d) => (f === "moon" ? (m.night(d) || {}).cond || "clear-night" : d.cond);
      const said = (d) => [say.name(d.from + 12 * HOUR, { weekday: "long" }), say.sky(cond(d)), `${say.temp(d.hi)} / ${say.temp(d.lo)}`, known(d.rain) && `${say.raw("field_rain")} ${say.water(d.rain)}`, known(d.wind) && `${say.raw("field_wind")} ${say.speed(d.wind)}`].filter(Boolean).join(", ");
      const attrs = (d) => `type="button" data-i="${d.i}" aria-pressed="${d === m.sel}" aria-label="${esc(said(d))}"`, box = v.rows ? $.list : $.days;
      if (v.rows) { $.list.style.top = `${v.y0}px`; $.list.className = `list${WARM.includes(f) ? "" : " one"}`; const R = this._rows(m, v); put($.list, m.days.map((d, i) => `<button ${attrs(d)} style="height:${v.row}px"><b>${esc(up(short(d)))}</b>${weatherSign(cond(d), 26)}${R[i]}</button>`).join("")); }
      else { $.days.style.top = `${v.y0}px`; $.days.style.height = `${v.base + v.under - v.y0 - 3}px`; put($.days, m.days.map((d) => `<button ${attrs(d)}><span>${esc(up(short(d, v.cw < (f === "moon" ? 52 : 44))))}</span>${weatherSign(cond(d), Math.max(14, Math.min(30, v.cw - 6)))}</button>`).join("")); }
      if (held !== undefined && held !== null && box.querySelector) { const b = box.querySelector(`[data-i="${held}"]`); if (b && b.focus && b !== root.activeElement) b.focus({ preventScroll: true }); }
    }
    /* Look `rows`: a small text, a bar and a value for each day */
    _rows(m, v) {
      const say = this._say, f = v.f, D = m.days, share = (q, all) => `${n1(clamp(q / (all || 1)) * 100)}%`, bar = (...parts) => `<i>${parts.map(([a, b, color]) => `<s style="left:${a};width:${b};background:${color}"></s>`).join("")}</i>`, one = (small, line, value) => `<span class="r">${esc(small)}</span>${line}<span class="n">${esc(value)}</span>`, rain = (d) => ((d.rain || 0) >= 0.1 ? say.water(d.rain) : !known(d.rain) && d.chance >= 20 ? say.percent(d.chance) : "");
      if (WARM.includes(f)) { const lo = Math.min(...D.map((d) => d.lo)), size = Math.max(1, Math.max(...D.map((d) => d.hi)) - lo); return D.map((d) => `<span class="r">${esc(rain(d))}</span><span class="n lo">${say.temp(d.lo)}</span>${bar([share(d.lo - lo, size), `max(7px,${share(d.hi - d.lo, size)})`, `linear-gradient(90deg,${heat(d.lo)},${heat((d.lo + d.hi) / 2)},${heat(d.hi)})`])}<span class="n">${say.temp(d.hi)}</span>`); }
      if (BLOWS.includes(f)) { const t = Math.max(9, ...D.map((d) => d.gust ?? d.wind ?? 0)); return D.map((d) => one(rain(d), bar(["0", share(d.gust ?? 0, t), rgba("#7fdcf3", 0.45)], ["0", share(d.wind ?? 0, t), "#7fdcf3"]), say.speed(d.gust ?? d.wind))); }
      if (f === "rain") { const t = Math.max(8, ...D.map((d) => d.rain || 0)); return D.map((d) => one(known(d.chance) ? say.percent(d.chance) : "", bar(["0", known(d.rain) ? share(d.rain, t) : share(d.chance || 0, 100), "#5cc4e0"]), known(d.rain) ? say.water(d.rain) : say.percent(d.chance))); }
      if (f === "sun") { const S = D.map(m.sky), t = Math.max(1, ...S.map((s) => (s ? s.long : 0))); return D.map((d, i) => one(known(d.uv) ? `UV ${say.number(d.uv)}` : "", bar(["0", share(S[i] ? S[i].long : 0, t), rgba(SUN, 0.3)], ["0", share((S[i] || {}).sun || 0, t), SUN]), say.hours((S[i] || {}).sun))); }
      return D.map((d) => { const q = m.night(d) || {}; return one(q.moonrise ? say.time(q.moonrise) : "", bar(["0", share(q.clear || 0, 1), "#cfd6ff"]), known(q.clear) ? say.percent(q.clear * 100) : "-").replace('<span class="r">', `$&${q.moonrise ? '<svg viewBox="0 0 7 6" aria-hidden="true"><path d="M3.5 0L7 6H0z"/></svg>' : ""}`); });
    }

    /* Only waves and stars move. Everything else is painted once. */
    _stillNow() { const v = this._view; return super._stillNow() || !v || v.plain || v.rows || !(v.f === "moon" || (v.f === "rain" && v.n && v.m.days.some((d) => v.amount(d) >= 0.1))); }

    draw(g, v) {
      const { w, h, m, plain, f, base } = v, t = this._clock, K = plain ? { ink: this._ink, water: "#2f9fc4", snow: "#a9c4d4", wind: "#2389b3", gust: rgba("#2389b3", 0.22), breeze: rgba("#2389b3", 0.6), line: "#2389b3", sun: "#f3bd3b", moon: "#7d8cd6", path: "#7d8cd6", shade: rgba(this._ink, 0.12) } : { ink: "#ffffff", water: "#5cc4e0", snow: "#f2f7ff", wind: "#7fdcf3", gust: rgba("#ffffff", 0.24), breeze: rgba("#a8e6f2", 0.78), line: "#ffffff", sun: SUN, moon: "#cfd6ff", path: "#f3f1e4", shade: rgba("#ffffff", 0.13) };
      const edge = v.rows || !base ? h : base;
      v.K = K;
      g.fillStyle = v.ground; g.fillRect(0, 0, w, h);
      if (!plain) { paintSky(g, w, edge, edge === h ? [v.sky[0], mix(v.sky[0], v.sky[1], 0.3)] : v.sky); if (f !== "moon" || v.rows) stars(g, w, v.top + 30, v.dark, t); }
      if (!v.n) return;
      if (!v.rows) {
        if (WARM.includes(f)) this._warmth(g, v, K);
        if (BLOWS.includes(f)) this._blow(g, v, K);
        if (f === "sun") this._light(g, v, K);
        if (f === "moon") this._nights(g, v, K, t);
        if (v.deep) this._water(g, v, K, t);
        if (f === "all") m.days.forEach((d, i) => known(d.dir) && arrow(g, v.X(i) - Math.min(10, v.cw * 0.25), base + 65, d.dir, 5.5, K.wind));
        g.fillStyle = rgba(K.ink, plain ? 0.22 : 0.42); g.fillRect(0, base - 0.5, w, 1);
        /* Frost lies on the ground */
        if (f === "plants") m.days.forEach((d, i) => { if (d.lo > 1) return; g.strokeStyle = plain ? "#8cc7e6" : COLD; g.lineWidth = 3; g.lineCap = "round"; g.setLineDash([]); g.beginPath(); g.moveTo(v.X(i) - v.cw * 0.32, base); g.lineTo(v.X(i) + v.cw * 0.32, base); g.stroke(); });
      }
      if (v.line !== null) { g.fillStyle = rgba(K.ink, 0.18); g.fillRect(16, v.line + 0.5, w - 32, 1); }
      if (v.hours) this._hourly(g, v, K);
    }
    /* From edge to edge: the first and the last day reach the border of the card */
    _wide(v, get) { const p = v.m.days.map((d, i) => [v.X(i), get(d)]); return [[-4, p[0][1]], ...p, [v.w + 4, p[p.length - 1][1]]]; }
    _warmth(g, v, K) {
      const hi = this._wide(v, (d) => v.Y(d.hi)), lo = this._wide(v, (d) => v.Y(d.lo)), q = g.createLinearGradient(0, v.Y(v.hi), 0, v.Y(v.lo) + 0.1);
      for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, heat(lerp(v.hi, v.lo, i / 6)));
      if (!v.plain) area(g, lo, v.base, rgba(v.sky[0], 0.34));
      g.fillStyle = q; g.beginPath(); smooth(g, hi); smooth(g, lo.slice().reverse(), true); g.closePath(); g.globalAlpha = 0.92; g.fill(); g.globalAlpha = 1;
      if (!v.plain) trace(g, hi, "#ffffff", 2.2);
    }
    _blow(g, v, K) {
      const G = this._wide(v, (d) => v.Y(d.gust ?? d.wind ?? 0)), W = this._wide(v, (d) => v.Y(d.wind ?? 0)), storm = v.f === "lightning";
      area(g, G, v.base, K.gust);
      if (!storm) { area(g, W, v.base, K.breeze); trace(g, W, K.line, 2.2); }
      trace(g, G, storm ? rgba(K.line, 0.7) : K.line, storm ? 1.6 : 1.2);
      v.m.days.forEach((d, i) => {
        if (storm && Forecast.stormOf(d)) bolt(g, v.X(i), v.base - 3, v.tall, K.sun);
        if (known(d.dir)) arrow(g, v.X(i), v.base + 16, d.dir, 7, K.wind);
      });
    }
    /* The rain stands on the horizon, or sinks into the ground under the temperatures */
    _water(g, v, K, t) {
      const down = v.f !== "rain", wide = Math.min(down ? (v.f === "plants" ? 32 : 26) : 34, v.cw - 6);
      v.m.days.forEach((d, i) => {
        const q = v.amount(d), e = Math.max(3, v.deep(q)), x = v.X(i) - wide / 2;
        if (q < 0.1) return;
        g.fillStyle = SNOW.test(d.cond || "") ? K.snow : K.water; g.beginPath();
        if (down) g.roundRect(x, v.base, wide, e, [0, 0, 6, 6]);
        else { g.moveTo(x, v.base); for (let k = 0; k <= 8; k++) g.lineTo(x + (k / 8) * wide, v.base - e + (e > 8 ? 1.4 * Math.sin(k * 0.95 + t * 1.8 + i) : 0)); g.lineTo(x + wide, v.base); g.closePath(); }
        g.fill();
      });
    }
    /* A hill for every day: the thin line is a day without clouds, the yellow is what probably gets through */
    _light(g, v, K) {
      const { lat, lon } = this._spot, high = v.chart - 26, px = (v.cw - 5) / v.long;
      v.m.days.forEach((d, i) => {
        const s = v.m.sky(d); if (!s || s.best < 0) return;
        const a = s.rise ?? d.from, b = s.set ?? d.to, x = (t) => v.X(i) + ((t - (a + b) / 2) / HOUR) * px, clear = [], light = [];
        for (let k = 0; k <= 24; k++) { const at = lerp(a, b, k / 24), c = Heaven.clear(Heaven.sun(at, lat, lon)) / v.peak, cloud = Heaven.cloud(d, at); clear.push([x(at), v.base - c * high]); light.push([x(at), v.base - c * high * (cloud === null ? 0 : Heaven.through(cloud))]); }
        area(g, clear, v.base, K.shade); if (known(s.sun)) area(g, light, v.base, K.sun); trace(g, clear, rgba(K.ink, 0.55), 1.3);
      });
    }
    /* Every night has its moon. The clearer the sky, the higher it stands, and the more stars there are. */
    _nights(g, v, K, t) {
      const { lat } = this._spot, D = v.m.days, N = D.map((d) => v.m.night(d));
      if (!v.plain) for (let i = 0; i < 90; i++) {
        const x = hash(i) * v.w, y = hash(i + 40) * (v.base - 14), n = N[clamp(Math.floor((x - 8) / v.cw), 0, D.length - 1)], c = y < v.cy - 20 ? 0.6 : n ? n.clear ?? 0.5 : 0, a = clamp((c - 0.15) * 1.2) * (0.25 + 0.6 * hash(i + 90)) * (0.8 + 0.2 * Math.sin(t * (0.4 + hash(i)) + i));
        if (a > 0.03) { g.fillStyle = rgba("#ffffff", a); g.beginPath(); g.arc(x, y, 0.6 + hash(i + 70) * 0.8, 0, TAU); g.fill(); }
      }
      N.forEach((n, i) => {
        if (!n) return;
        const x = v.X(i), y = v.Y(n.clear), c = g.createLinearGradient(0, y, 0, v.base), wide = v.R * 1.7;
        c.addColorStop(0, rgba(K.moon, 0.5)); c.addColorStop(1, rgba(K.moon, 0.06));
        g.fillStyle = c; g.fillRect(x - wide / 2, y, wide, v.base - y);
        disc(g, x, y, v.R, n.age, lat < 0);
      });
      /* The small arrow says that the moon comes up at that time */
      for (const q of v.labels) if (q.rise) { g.fillStyle = rgba(K.ink, 0.72); g.beginPath(); g.moveTo(q.rise, v.base + 13.5); g.lineTo(q.rise + 3.4, v.base + 20); g.lineTo(q.rise - 3.4, v.base + 20); g.closePath(); g.fill(); }
    }

    /* The chosen day, hour by hour */
    _hourly(g, v, K) {
      const { m, w, plain, f } = v, q = v.hours, H = q.H, step = q.x(q.from + HOUR), mid = (k) => q.x(k.t + HOUR / 2), { lat, lon } = this._spot;
      /* The curve goes on to the border when the hours do */
      const edges = (get) => { const l = H.map((k) => [mid(k), get(k)]); if (l[0][0] < step) l.unshift([-4, l[0][1]]); if (l[l.length - 1][0] > w - step) l.push([w + 4, l[l.length - 1][1]]); return l; };
      const bars = (high) => { for (const k of H) if ((k.rain || 0) >= 0.05) { const e = Math.max(2, Math.sqrt(k.rain / q.wet) * high); g.fillStyle = SNOW.test(k.cond || "") ? K.snow : K.water; g.beginPath(); g.roundRect(q.x(k.t) + 1.5, q.base - e, Math.max(1, step - 3), e, [3, 3, 0, 0]); g.fill(); } };
      if (WARM.includes(f)) {
        const p = edges((k) => q.y2(k.temp)), c = g.createLinearGradient(0, q.y + 10, 0, q.base), l = g.createLinearGradient(0, q.y + 10, 0, q.base - 10);
        for (let i = 0; i <= 5; i++) { c.addColorStop(i / 5, rgba(heat(lerp(q.hi, q.lo - 1, i / 5)), lerp(0.62, 0.12, i / 5))); l.addColorStop(i / 5, heat(lerp(q.hi, q.lo, i / 5))); }
        area(g, p, q.base, c); trace(g, p, l, 2.4);
        if (f !== "temperature") bars(q.high * 0.42);
      } else if (BLOWS.includes(f)) {
        const G = edges((k) => q.y2(k.gust ?? k.wind)), W = H.every((k) => known(k.wind)) ? edges((k) => q.y2(k.wind)) : [];
        area(g, G, q.base, plain ? K.gust : rgba("#ffffff", 0.16));
        if (f === "wind") { area(g, W, q.base, plain ? rgba("#2389b3", 0.55) : rgba("#7fdcf3", 0.6)); trace(g, W, plain ? K.line : "#c9f2fa", 2); }
        else { bars(q.high * 0.5); trace(g, G, rgba(K.line, 0.6), 1.6); for (const k of H) if (STORM.test(k.cond || "")) bolt(g, mid(k), q.base - 4, 26, K.sun); }
      } else if (f === "rain") bars(q.high - 18);
      else if (f === "sun") {
        const clear = [], light = [], day = m.sel, s = m.sky(day);
        for (let i = 0; i <= 48; i++) { const t = lerp(s.rise, s.set, i / 48), x = q.x(t); clear.push([x, q.y2(t)]); light.push([x, q.y2(t, Heaven.through(Heaven.cloud(day, t)))]); }
        area(g, clear, q.base, K.shade); area(g, light, q.base, K.sun); trace(g, clear, rgba(K.ink, 0.55), 1.4);
      } else {
        /* The way of the moon through the night, and the clouds that hang into it */
        const way = []; let now = null;
        for (const p of q.way) { if (!p) { now = null; continue; } if (!now) way.push((now = [])); now.push(p); }
        for (const p of way) { area(g, p, q.base, rgba(K.moon, 0.14)); trace(g, p, K.path, 2); }
        const all = way.flat().filter((p) => p[0] > 14 && p[0] < w - 14), peak = all.length ? all.reduce((a, b) => (b[1] < a[1] ? b : a)) : null, c = H.map((k) => [mid(k), q.y - 2 + (k.cloud / 100) * (q.high - 8)]);
        c.unshift([-4, c[0][1]]); c.push([w + 4, c[c.length - 1][1]]);
        area(g, c, q.y - 2, plain ? rgba("#8d9dab", 0.36) : rgba("#8e9bc4", 0.36));
        if (peak) disc(g, peak[0], peak[1], 9, q.age, lat < 0);
      }
      g.fillStyle = rgba(K.ink, 0.3); g.fillRect(0, q.base - 0.5, w, 1);
      /* What is already behind you */
      if (m.now < q.to && q.x(m.now) > 8) {
        /* The line for now starts below a number that is in its way */
        const x = q.x(m.now), way = v.labels.filter((l) => l.y > q.y && l.y < q.base && Math.abs(l.x - x) < l.text.length * 3.5 + 5), y = Math.max(q.y + 4, ...way.map((l) => l.y + 10));
        g.fillStyle = rgba(v.rows && !plain ? v.sky[0] : v.ground, 0.62); g.fillRect(0, q.y - 2, x, q.high + 1); g.fillStyle = K.ink; g.fillRect(x - 1, y, 2, Math.max(0, q.base - y));
      }
    }
  }

  const weather = { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } };
  MaiHaForecastCard.spec = {
    tag: "mai-ha-forecast-card", card: CARD, texts: TEXTS, groups: GROUPS, says: ({ focus }) => [...(SAYS[focus] || [focus]), "values", "words"], editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: {},
    form: (p) => [weather, p.choice("focus"), p.group("_look", "mdi:palette-outline", [p.choice("look"), p.number("days", 2, 16, 1), p.toggle("hours"), p.choice("motion"), p.choice("language")]), p.group("_units", "mdi:ruler", [p.grid(p.choice("units"), p.choice("wind_units"), p.choice("rain_units"))])],
  };
  /* Home Assistant offers the card for every weather service that has a forecast */
  const suggestion = (hass, id) => { const s = hass.states[id]; return s && id.startsWith("weather.") && ((s.attributes || {}).supported_features || 0) & 7 ? { config: { type: "custom:mai-ha-forecast-card", weather_entity: id } } : null; };
  register(MaiHaForecastCard, { suggestion, Forecast, Say, Heaven, foretell, weatherSign, withWeather, KINDS });
}

{
/*
 * Shared by the dashboards: Landscape and Dial. Both show the whole weather station and the sky in one picture.
 * They stand on the weather cards (src/weather/shared.js), and take what the other cards can calculate and draw from LIB.
 * build.mjs puts these files in a block of their own, inside the one of the weather cards.
 *
 * Testing project, built with AI. See the README.
 */

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */
const disc = (g, x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
function stars(g, w, h, alpha, t, n = 90) {
  if (alpha <= 0.02) return;
  for (let i = 0; i < n; i++) {
    g.fillStyle = rgba("#ffffff", alpha * (0.25 + 0.6 * hash(i + 90)) * (0.82 + 0.18 * Math.sin(t * (0.4 + hash(i)) + i)));
    g.beginPath(); g.arc(hash(i) * w, hash(i + 40) * h, 0.7 + hash(i + 70) * 0.9, 0, TAU); g.fill();
  }
}
/* The moon, flat: a dark disc and its bright part. lit 0 to 1, tilt in degrees from "bright on the right". */
function moonDisc(g, x, y, r, { lit, tilt = 0, on = "#fbe7ae", off = "#39407e" }) {
  if (off) disc(g, x, y, r, off);
  g.save(); g.translate(x, y); g.rotate(tilt * RAD); g.fillStyle = on; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
  if (lit < 0.995) g.ellipse(0, 0, r * Math.abs(1 - 2 * lit), r, 0, Math.PI / 2, lit < 0.5 ? -Math.PI / 2 : Math.PI * 1.5, lit < 0.5); else g.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5);
  g.fill(); g.restore();
}
/* A bolt like the one on the icon of the lightning card, h tall, its tip on x, y */
function bolt(g, x, y, h, color) {
  const P = [[402, 42], [306, 172], [370, 172], [352, 254], [452, 120], [388, 120]], k = h / 212;
  g.fillStyle = color; g.beginPath(); P.forEach(([a, b], i) => g[i ? "lineTo" : "moveTo"](x + (a - 352) * k, y + (b - 254) * k)); g.closePath(); g.fill();
}
/* Petals of the wind rose. rose: 16 directions, 4 strengths each, together 1. */
const TONES = ["#c4edf5", "#5fcfd6", "#ffcf5a", "#f8743f"];
function petals(g, x, y, r0, r1, rose, tones = TONES, half = 9.2) {
  const sum = (l) => l.reduce((a, b) => a + b, 0), top = Math.max(...rose.map(sum)), far = (v) => Math.sqrt(r0 ** 2 + (v / top) * (r1 ** 2 - r0 ** 2));
  rose.forEach((parts, i) => {
    const a = (i * 22.5 - 90) * RAD, h = half * RAD; let done = 0;
    if (sum(parts) >= 0.004) parts.forEach((v, j) => { if (v <= 0) return; const from = far(done), to = far(done + v); done += v; g.fillStyle = tones[j]; g.beginPath(); g.arc(x, y, to, a - h, a + h); g.arc(x, y, from, a + h, a - h, true); g.closePath(); g.fill(); });
  });
}
/* Where the wind comes from, as an arrow on the edge pointing inwards */
function pointer(g, x, y, r, deg, size, color) {
  const a = (deg - 90) * RAD, at = (d, side) => [x + d * Math.cos(a) - side * Math.sin(a), y + d * Math.sin(a) + side * Math.cos(a)];
  g.fillStyle = color; g.beginPath(); g.moveTo(...at(r, 0)); g.lineTo(...at(r + size * 1.5, size * 0.78)); g.lineTo(...at(r + size * 1.08, 0)); g.lineTo(...at(r + size * 1.5, -size * 0.78)); g.closePath(); g.fill();
}
/* A canvas that fits its box. DPR: how many dots the screen has for each pixel, fewer on slow devices. */
let DPR = 1;
function fit(canvas, w, h) {
  const W = Math.max(1, Math.round(w * DPR)), H = Math.max(1, Math.round(h * DPR));
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const g = canvas.getContext("2d"); g.setTransform(DPR, 0, 0, DPR, 0, 0); return g;
}

function glow(g, x, y, r, c, a) {
  if (r <= 0 || a <= 0.004) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.45)); q.addColorStop(0.62, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0));
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
/* The full moon as a flat drawing: one light color, the seas in two darker tones, a few bright craters. The seas are where they really are
   (north up, x, y, half width, half height, turn, on a disc with radius 160). Soft spots are added up and cut at a level, so that they melt into each other. */
const SEAS = [[-92, -30, 30, 50, 0.2], [-84, 22, 26, 34, -0.3], [-104, -62, 18, 26, 0.5], [-42, -66, 43, 36, 0], [-14, -58, 22, 20, 0], [30, -54, 27, 23, 0.3], [56, -16, 33, 23, 0.35], [36, -8, 20, 15, 0], [76, -2, 20, 18, 0], [105, -46, 14, 18, 0.2],
  [88, 24, 17, 27, 0.2], [62, 34, 13, 13, 0], [4, -24, 14, 9, 0.2], [-48, 2, 28, 18, 0], [-24, 40, 28, 20, 0.2], [-46, 46, 22, 18, 0], [-76, 58, 15, 16, 0], [-34, -114, 38, 3.4, -0.1], [22, -113, 34, 3.4, 0.14]];
const FACES = {};
function moonFace(size) {
  const n = size > 260 ? 1000 : 300; if (FACES[n]) return FACES[n];
  const make = (w) => { const c = document.createElement("canvas"); c.width = c.height = w; return [c, c.getContext("2d", { willReadFrequently: true })]; }, [spots, s] = make(320), [c, g] = make(n), k = n / 320;
  s.translate(160, 160); s.globalCompositeOperation = "lighter";
  for (const [x, y, a, b, turn] of SEAS) { s.save(); s.translate(x, y); s.rotate(turn); s.scale(a * 1.75, b * 1.75); const q = s.createRadialGradient(0, 0, 0, 0, 0, 1); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, rgba("#ffffff", 0.62 * (1 - (i / 6) ** 2) ** 2)); s.fillStyle = q; s.fillRect(-1, -1, 2, 2); s.restore(); }
  g.imageSmoothingQuality = "high"; g.drawImage(spots, 0, 0, n, n); const im = g.getImageData(0, 0, n, n), d = im.data, A = hex("#f8eed4"), B = hex("#dfd2b1"), C = hex("#cdbd98"), soft = 255 * (n > 500 ? 0.012 : 0.03), step = (v, at) => clamp((v - 255 * at + soft) / (2 * soft));
  for (let i = 0; i < n * n; i++) { const v = d[i * 4 + 3], one = step(v, 0.215), two = step(v, 0.53); for (let j = 0; j < 3; j++) d[i * 4 + j] = lerp(lerp(A[j], B[j], one), C[j], two); d[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); g.scale(k, k); g.translate(160, 160);
  for (const [x, y, r, a] of [[-14, 108, 7, 0.9], [-54, -14, 5.5, 0.85], [-98, -12, 3.6, 0.8], [-116, -46, 3.2, 0.9], [40, 92, 5, 0.35], [70, 74, 7, 0.3], [18, 72, 6, 0.28], [-44, 92, 6, 0.3], [6, 128, 6, 0.3], [96, 74, 5, 0.3]]) disc(g, x, y, r, `rgba(255,251,240,${a})`);
  g.globalCompositeOperation = "destination-in"; disc(g, 0, 0, 159.5, "#000000"); return (FACES[n] = c);
}
/* The moon as it stands in the sky. lit 0 to 1, tilt: where the light comes from, face: how far its north is turned from straight up.
   off: color of the dark side (null: none), shine: light from Earth on it, tint: multiplied over the bright side */
function bigMoon(g, x, y, r, { lit = 1, tilt = 0, face = 0, off = null, shine = 0, tint = null, alpha = 1 } = {}) {
  if (r < 1) return; const pic = moonFace(r * 2 * DPR), put = () => { g.save(); g.rotate(face * RAD); g.imageSmoothingQuality = "high"; g.drawImage(pic, -r, -r, r * 2, r * 2); g.restore(); };
  g.save(); g.translate(x, y); g.globalAlpha *= alpha; if (off) disc(g, 0, 0, r - 0.4, off);
  if (shine > 0.01 && lit < 0.99) { g.save(); g.globalAlpha *= shine; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); put(); g.globalAlpha = 1; g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, "#8fa9dc"); g.restore(); }
  if (lit > 0.004) { g.save(); g.beginPath(); if (lit < 0.995) { const a = tilt * RAD; g.save(); g.rotate(a); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, r * Math.abs(1 - 2 * lit), r, 0, Math.PI / 2, lit < 0.5 ? -Math.PI / 2 : Math.PI * 1.5, lit < 0.5); g.restore(); } else g.arc(0, 0, r, 0, TAU);
    g.clip(); put(); if (tint) { g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r + 1, tint); } g.restore(); }
  g.restore();
}
/* Earth's shadow on the moon. sx, sy: middle of the shadow from the middle of the moon, U: its size, all in moon radii. Gives back how deep the moon is in it. */
function shadowed(g, x, y, r, { sx, sy, U = 2.7, face = 0 }) {
  const far = Math.hypot(sx, sy), all = ease((U - 0.35 - far) / 1.1), cx = sx * r, cy = sy * r;
  g.save(); g.translate(x, y); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.save(); g.rotate(face * RAD); g.imageSmoothingQuality = "high"; g.drawImage(moonFace(r * 2 * DPR), -r, -r, r * 2, r * 2); g.restore();
  /* The dim ring around the shadow, then the shadow: almost black beside a bright moon, copper once the moon is inside */
  g.globalCompositeOperation = "multiply"; const dim = g.createRadialGradient(cx, cy, r * U, cx, cy, r * (U + 1.6)); dim.addColorStop(0, "rgba(92,74,84,.6)"); dim.addColorStop(1, "rgba(92,74,84,0)"); g.fillStyle = dim; g.beginPath(); g.rect(-r - 1, -r - 1, r * 2 + 2, r * 2 + 2); g.arc(cx, cy, r * U, 0, TAU, true); g.fill();
  const q = g.createRadialGradient(cx, cy, r * Math.max(0, U - 2.5), cx, cy, r * U); for (const [at, dark, copper] of [[0, "#331a20", "#a63a20"], [0.45, "#351b21", "#cf5429"], [0.82, "#3a1f25", "#f58b4c"], [1, "#44282e", "#ffd2a0"]]) q.addColorStop(at, mix(dark, copper, all));
  g.beginPath(); g.arc(cx, cy, r * U, 0, TAU); g.fillStyle = q; g.fill(); g.restore(); return all;
}
/* A bright planet: a point with four thin rays */
function spark(g, x, y, r, c, t = 0) {
  glow(g, x, y, r * 7, c, 0.5); const k = 1 + 0.14 * Math.sin(t * 3); g.fillStyle = rgba(c, 0.85); g.beginPath();
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, l = r * 4.2 * k; g.moveTo(x + r * 0.42 * Math.cos(a + 1.57), y + r * 0.42 * Math.sin(a + 1.57)); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.lineTo(x + r * 0.42 * Math.cos(a - 1.57), y + r * 0.42 * Math.sin(a - 1.57)); } g.fill(); disc(g, x, y, r, "#ffffff");
}
/* A curve in the sky with two colors: what is over and what is to come */
const dotted = (g, p, color, w = 1.5, dash = [1, 7]) => { if (p.length < 2) return; g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash); g.beginPath(); curve(g, p); g.stroke(); g.setLineDash([]); };

/* ------------------------------------------------------------------ */
/* What a dashboard is made of                                         */
/* ------------------------------------------------------------------ */
/* The parts: the names in the settings, and the short ones in the code */
const PARTS = { sun: "sun", moon: "moon", temperature: "temp", feels_like: "feels", wind: "wind", rain: "rain", lightning: "bolts", plants: "plants", forecast: "ahead" };
/* The day in quarter hours, and how many plants fit side by side */
const N = 96, MOST = 6;
/* Clouds in percent for the states of a weather entity, for those that don't give a number */
const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
/* Events that can take over the scene, the rarest first */
const EVENTS = ["solar", "lunar", "aurora", "iss", "super", "pair", "meteor", "shine"], SIDES = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];
BASE.rain = LIB.rain.toMm; BASE.far = LIB.lightning.toKm;

/* The sensors: names as in the cards of their own */
const { wind_entity, direction_entity, gust_entity } = LIB.wind.SENSORS, { globe_entity, feels_entity, temp_entity, humidity_entity } = LIB.temperature.SENSORS, AIR = { globe_entity, feels_entity, temp_entity, humidity_entity, wind_entity, direction_entity, gust_entity };
const quiet = (w = {}) => ({ kind: w.kind || [], yes: w.yes || /$^/, ...(w.base ? { base: w.base } : {}) }), RAIN = { base: "rain" };
const DASH = {
  /* No main sensor: Home Assistant would offer a whole dashboard for every single one */
  sensors: Object.fromEntries(Object.entries({ ...AIR, rate_entity: RAIN, daily_entity: RAIN, weekly_entity: RAIN, monthly_entity: RAIN, strikes_entity: {}, distance_entity: { base: "far" }, time_entity: {}, uv_entity: {}, weather_entity: {}, aurora_entity: {}, iss_entity: {} }).map(([k, w]) => [k, quiet(w)])),
  options: { language: LANGUAGES, units: ["auto", "C", "F"], wind_units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], motion: MOTIONS, parts: Object.keys(PARTS), feels_source: ["sun", "shade", "station"], preview_event: ["none", ...EVENTS] },
  defaults: { language: "auto", units: "auto", wind_units: "auto", motion: "full", parts: Object.keys(PARTS), events: "full", feels_source: "sun", globe_size: 60, height: "auto", show_header: true, preview_event: "none", plants: [] },
};
/* Everything that Home Assistant knows and a dashboard can show */
function findAll(hass) {
  const states = Object.values((hass && hass.states) || {}), one = (test) => (states.find((s) => test(s, s.attributes || {})) || {}).entity_id, { rate_entity, daily_entity, weekly_entity, monthly_entity } = LIB.rain.findSensors(hass);
  const found = {
    ...discover(hass, AIR), rate_entity, daily_entity, weekly_entity, monthly_entity, ...LIB.lightning.findSensors(hass),
    uv_entity: one((s, a) => /^sensor\./.test(s.entity_id) && (a.unit_of_measurement === "UV index" || /uv_index|uv_radiation/.test(s.entity_id))), weather_entity: withWeather(hass).weather_entity || one((s) => /^weather\./.test(s.entity_id)),
    aurora_entity: one((s) => /^sensor\..*(aurora|northern_lights|kp_index|k_index)/.test(s.entity_id)), iss_entity: one((s, a) => /^sensor\./.test(s.entity_id) && Array.isArray(a.passes)), plants: LIB.plant.findSensors(hass).slice(0, MOST),
  };
  return Object.fromEntries(Object.entries(found).filter(([, v]) => v && v.length));
}
/* The plants: sensors, or a line with all that the plants card knows about them */
function plantsOf(config) {
  const list = config.plants || [];
  if (!Array.isArray(list)) throw new Error("plants: use a list, one line for each plant");
  if (list.length > MOST) throw new Error(`plants: ${list.length} are too many for one picture, the maximum is ${MOST}`);
  return list.map((p) => (typeof p === "string" ? { entity: p } : { ...p })).filter((p) => p.entity);
}

/* ------------------------------------------------------------------ */
/* Words and numbers, safe to put into a page                          */
/* ------------------------------------------------------------------ */
const say = (text, vars = {}) => esc(text).replace(/\{(\w+)\}/g, (a, k) => (k in vars ? vars[k] : a)), big = (s) => s && s[0].toUpperCase() + s.slice(1);
/* The other way round, for words that are painted */
const plain = (s) => String(s).replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot|#39);/g, (a, k) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[k]);
class Words {
  constructor(card) { this.card = card; }
  /* Words of the dashboards, and words that another card has already */
  t(k, vars) { return say(this.card._raw(k), vars); }
  of(id, k, vars) { return say(this.card._config.texts[k] || LIB[id].TEXTS[this.card._lang()][k] || "", vars); }
  num(v, digits = 0) { return this.card._number(v, digits); }
  /* A temperature, and the difference between two */
  deg(v, digits = 1) { return this.card._deg(v, digits); }
  gap(v, digits = 1) { return this.card._diff(Math.abs(v), digits, false); }
  /* Wind comes in km/h */
  get wind() { const c = this.card, u = c._config.wind_units, s = c._unitOf(c._config.wind_entity); return u !== "auto" ? u : SPEED[s] ? s : /^kt/i.test(s) ? "kn" : "km/h"; }
  speed(v, bare) { const u = this.wind, n = u === "bft" ? `${LIB.wind.beaufort(v / 3.6)}` : this.num((v / 3.6) * SPEED[u], u === "m/s" && v < 36 ? 1 : 0); return bare ? n : `${n}\u00a0${this.windUnit}`; }
  get windUnit() { return this.wind === "bft" ? "Bft" : this.wind; }
  force(v) { return this.of("wind", `force_${LIB.wind.beaufort(v / 3.6)}`); }
  /* Rain comes in mm, distances in km. Inches and miles when the sensors use them. */
  get inches() { const c = this.card; return ["daily_entity", "rate_entity", "weekly_entity", "monthly_entity"].some((k) => /^in/i.test(c._unitOf(c._config[k]))); }
  mm(v, more = "") { return this.inches ? `${this.num(v / 25.4, 2)}\u00a0in${more}` : `${this.num(v, v < 10 ? 1 : 0)}\u00a0mm${more}`; }
  get miles() { return /^mi/i.test(this.card._unitOf(this.card._config.distance_entity)) || (this.card._hass.config || {}).unit_system?.length === "mi"; }
  km(v) { return this.miles ? `${this.num(v / 1.609344)}\u00a0mi` : `${this.num(v)}\u00a0km`; }
  /* A direction, as the moon card and the wind card write it */
  side(az) { return this.of("lunar", `dir_${SIDES[LIB.wind.point(az)]}`); }
  from(D) { return this.of("wind", SIDES[LIB.wind.point(D.wind.from)]); }
  wind_from(D) { return D.wind.known ? this.of("wind", "detail", { from: this.from(D), name: LIB.wind.NAMES[LIB.wind.point(D.wind.from)] }) : ""; }
  gusts(D) { return known(D.wind.gust) ? big(this.of("wind", "gusts", { gust: this.speed(D.wind.gust) })) : ""; }
  humid(D) { return known(D.temp.humid) ? this.of("temperature", "humidity", { humidity: `${this.num(D.temp.humid)}%` }) : ""; }
  feels(D) { return this.of("temperature", `feels_${LIB.temperature.levelOf(D.feels.now)}`); }
  /* The two things that matter most for what the temperature feels like */
  why(D) {
    const F = D.feels, T = (k, v) => this.of("temperature", k, { n: this.gap(v, 0) }), d = F.now - D.temp.now; if (F.station) return this.of("temperature", "why_station");
    const list = [[F.sun, "sun_adds", "sky_takes"], [F.wind, "", "wind_takes"], [F.damp, "damp_adds", D.temp.humid < 45 ? "dry_takes" : ""]].map(([v, up, down]) => ({ v: Math.abs(v), k: v > 0 ? up : down })).filter((q) => q.k && q.v >= 0.95).sort((a, b) => b.v - a.v).slice(0, 2).map((q) => T(q.k, q.v)).join(", ");
    return list ? big(list) : Math.abs(d) < 0.95 ? this.of("temperature", "why_none") : T(d < 0 ? "why_colder" : "why_warmer", d);
  }
  /* Warmer or colder than yesterday, in one line */
  diff(D) { const d = D.temp.diff; return !known(d) ? "" : Math.abs(d) < 0.5 ? this.t("same") : this.t(d > 0 ? "warmer" : "colder", { n: this.gap(d) }); }
  strikes(n) { return this.t(n === 1 ? "strikes_one" : "strikes_many", { n: this.num(n) }); }
  /* Lightning in up to three lines, the first one big: how far while the storm is there, how many once it is over */
  bolts(D, all = true) {
    const B = D.bolts, last = this.of("lightning", "detail_last_today", { last: D.clock(B.last.t) }), list = B.active ? [B.last.known ? this.t("away", { distance: this.km(B.last.km) }) : this.strikes(B.count), this.of("lightning", B.word), B.last.known ? this.strikes(B.count) : last] : [this.strikes(B.count), last];
    return list.slice(0, all ? 3 : 2);
  }
  /* When the sun and the moon come and go. Not every day has a sunset, not everybody a UV sensor. */
  sun(D) { const S = D.sun, time = known(S.set) && S.set > D.now ? D.clock(S.set) : "", uv = known(S.uv) ? this.num(S.uv) : ""; return time ? this.t(uv ? "sun_uv" : "sun_sets", { uv, time }) : uv ? `${this.of("solar", "uv_label")} ${uv}` : ""; }
  /* How much of the moon is lit, and when it goes or comes */
  lit(D, all) { const M = D.moon, n = Math.round(M.lit * 100); return all && M.next ? this.t(M.next.up ? "lit_rises" : "lit_sets", { n, time: D.clock(M.next.t) }) : this.t("moon_lit", { n }); }
  moon(up, t) { return `${this.of("lunar", up ? "field_moonrise" : "field_moonset")} ${this.card._time(t, this.card._tz)}`; }
  /* The next full moon, or the next new one when it is full now */
  month(D) { const M = D.moon, dark = M.lit > 0.985, when = dark ? M.fresh : M.full; return when ? this.of("lunar", dark ? "month_new" : "month_full", { date: D.dayOf(when.t ?? when) }) : ""; }
  /* The picture in words, for people who don't see it */
  aloud(D, K) { return plain([[D.place, D.time].filter(Boolean).join(", "), D.event && K.sky * K.moon > 0.5 ? `${D.event.name}, ${D.event.at(D.now).line}` : "", K.temp > 0.5 && `${this.of("temperature", "step_air")} ${this.deg(D.temp.now)}`, K.feels > 0.5 && `${this.of("temperature", "feels_like")} ${this.deg(D.feels.now)}`, K.wind > 0.5 && `${this.force(D.wind.now)}, ${this.speed(D.wind.now)}`, K.rain > 0.5 && known(D.rain.today) && (D.rain.today > 0.05 ? this.t("rain_total", { n: this.mm(D.rain.today) }) : this.t("rain_none")), K.bolts > 0.5 && this.strikes(D.bolts.count), K.moon > 0.5 && D.moon.height > 0 && `${D.moon.name}, ${this.lit(D)}`].filter(Boolean).join(". ")); }
  /* The weather in one line, for the bottom of an event: [name, value, sensor] */
  brief(D, K, wide = true) {
    const c = this.card._config, R = D.rain, rain = R.now ? [this.t("rain_right"), this.mm(R.now, "/h"), c.rate_entity] : known(R.week) ? [wide ? this.t("rain_week_long") : this.of("rain", "field_week"), this.mm(R.week), c.weekly_entity] : known(R.today) ? [this.of("rain", "field_today"), this.mm(R.today), c.daily_entity] : null;
    return [K.temp > 0.5 && [this.humid(D) || this.of("temperature", "step_air"), this.deg(D.temp.now), c.temp_entity], K.feels > 0.5 && [this.of("temperature", "feels_like"), this.deg(D.feels.now), c.globe_entity], K.wind > 0.5 && [(wide && this.wind_from(D)) || (D.wind.known ? big(this.from(D)) : this.force(D.wind.now)), this.speed(D.wind.now), c.wind_entity], K.rain > 0.5 && rain].filter(Boolean);
  }
}

/* ------------------------------------------------------------------ */
/* The sky                                                             */
/* ------------------------------------------------------------------ */
const wrap180 = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
/* Where a direction lies on the way across the sky, from 0 to 1: a quarter for east, three quarters for west. What is highest in the north, as the sun is in the other half of the world, goes from left to right, too. */
const along = (az, north) => (north ? 180 - wrap180(az) : az) / 360;
/* Height and direction of a point among the stars: right ascension and declination in degrees */
function starAt(ms, lat, lon, ra, dec) {
  const H = (280.46061837 + 360.98564736629 * (ms / DAY - 10957.5) + lon - ra) * RAD, f = lat * RAD, d = dec * RAD, el = Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H));
  return { el: el / RAD, az: (Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f)) / RAD + 360) % 360 };
}
function planetAt(name, ms, lat, lon) {
  const L = LIB.lunar, p = L.planetGeo(name, L.centuries(ms)), ob = 23.4367 * RAD, l = p.lam * RAD, b = p.bet * RAD, dec = Math.asin(Math.sin(b) * Math.cos(ob) + Math.cos(b) * Math.sin(ob) * Math.sin(l)), ra = Math.atan2(Math.sin(l) * Math.cos(ob) - Math.tan(b) * Math.sin(ob), Math.cos(l));
  return starAt(ms, lat, lon, ra / RAD, dec / RAD);
}
/* The way of the moon from rising to setting, for the night it is up now or comes up next */
function nightOf(now, lat, lon) {
  const L = LIB.lunar, turns = L.moonTimes(now - 26 * HOUR, now + 40 * HOUR, lat, lon), up = L.moonEl(now, lat, lon) > -0.833, rise = up ? turns.filter((q) => q.up && q.t <= now).pop() : turns.find((q) => q.up && q.t > now), set = rise && turns.find((q) => !q.up && q.t > rise.t);
  if (!set) return { north: lat < 0 }; const way = Array.from({ length: 61 }, (_, i) => { const t = lerp(rise.t, set.t, i / 60), m = L.moon(t, lat, lon); return { t, az: m.az, el: m.el }; }), top = way.reduce((a, q) => (q.el > a.el ? q : a));
  return { rise: rise.t, set: set.t, way, north: Math.cos(top.az * RAD) > 0 };
}
/* When an event is worth the whole picture: from, to. An eclipse gets an hour before it starts, a pass of the space station five minutes. */
function timesOf(e) {
  if (e.id === "aurora") return [-Infinity, Infinity]; if (e.id === "iss") return [e.start - 5 * MIN, e.end + 20e3];
  if (e.id === "lunar") return [Math.max(e.u1, e.start) - HOUR, Math.min(e.u4, e.end) + 10 * MIN]; if (e.id === "solar") return [e.start - HOUR, e.end + 10 * MIN];
  return [e.start - (e.id === "super" ? 30 * MIN : 0), e.end];
}

/* An event as the dashboards draw it. from and to: the stretch of time that a time lapse shows. begin: from then on it is really there.
   at(t): everything that changes with the time. marks: the moments worth a word. Every text is safe to put into a page. */
function eventOf(e, { now, lat, lon, tz, W, clock }) {
  const L = LIB.lunar, moon = (t) => L.moon(t, lat, lon), own = (k, v) => W.of("lunar", k, v), id = e.id, height = (v) => W.t("high", { height: Math.round(v) }), where = (az, el) => W.t("where", { direction: W.side(az), height: Math.round(el) }), look = (az, el) => W.t("look", { direction: W.side(az), height: Math.round(el) }), all = { id, uid: e.uid, e, color: L.COLORS[id] };
  if (id === "aurora") return { ...all, name: own(lat < 0 ? "ev_aurora_south" : "ev_aurora"), from: now - 90 * MIN, to: now + 150 * MIN, begin: -Infinity, best: now, live: true, kp: (e.level / e.max) * 9, need: (e.needed / e.max) * 9, level: e.max > 9 ? `${W.num(e.level)}%` : W.num(e.level, 1), percent: e.max > 9, look: { az: lat < 0 ? 170 : 350, el: 25 }, marks: [],
    facts: [own("aurora_a", { level: e.max > 9 ? `${W.num(e.level)}%` : W.num(e.level, 1), needed: e.max > 9 ? `${W.num(e.needed)}%` : W.num(e.needed) }), own("aurora_b", { direction: own(lat < 0 ? "dir_s" : "dir_n") })], at: (t) => ({ line: W.t("visible"), power: 0.75 + 0.25 * Math.sin((t - now) / (17 * MIN)) }) };
  if (id === "iss") {
    const v = ([az, el]) => [Math.cos(el * RAD) * Math.sin(az * RAD), Math.cos(el * RAD) * Math.cos(az * RAD), Math.sin(el * RAD)], [A, M, B] = [v(e.from), v(e.top), v(e.to)], c = M.map((m, i) => 2 * m - (A[i] + B[i]) / 2), side = (p) => W.side(p[0]);
    const way = (k) => { const p = A.map((a, i) => (1 - k) ** 2 * a + 2 * k * (1 - k) * c[i] + k * k * B[i]), n = Math.hypot(...p) || 1; return { az: (Math.atan2(p[0], p[1]) / RAD + 360) % 360, el: Math.asin(clamp(p[2] / n, -1, 1)) / RAD }; };
    return { ...all, name: own("ev_iss"), from: e.start - 20e3, to: e.end + 20e3, begin: e.start - 20e3, best: e.max, start: e.start, end: e.end, way, look: { az: way(0.5).az, el: 40 }, facts: [own("iss_a", { minutes: Math.max(1, Math.round((e.end - e.start) / MIN)), height: Math.round(e.top[1]) }), own("iss_ground", { from: side(e.from), to: side(e.to) })], marks: [[e.start, big(side(e.from))], [e.max, height(e.top[1])], [e.end, big(side(e.to))]],
      at: (t) => { const k = clamp((t - e.start) / (e.end - e.start)), p = way(k); return { k, ...p, on: t >= e.start && t <= e.end, line: t < e.start ? W.t("rises_at", { time: clock(e.start) }) : t > e.end ? W.t("gone") : where(p.az, p.el) }; } };
  }
  const best = clamp(e.max || e.t, e.start, e.end), m0 = moon(best), pad = (e.end - e.start) * 0.06, base = { ...all, best, start: e.start, end: e.end, begin: e.start, from: e.start - pad, to: e.end + pad }, even = (a, b) => (n) => Array.from({ length: n }, (_, i) => lerp(a, b, i / (n - 1)));
  if (id === "lunar") {
    const spot = (t) => { const d = e.sep(t), q = Math.sqrt(Math.max(0, d * d - e.low * e.low)) * (t < e.max ? -1 : 1), m = moon(t), a = m.face * RAD; return { sx: q * Math.cos(a) - e.low * Math.sin(a), sy: q * Math.sin(a) + e.low * Math.cos(a), U: e.umbra, face: m.face, az: m.az, el: m.el }; };
    return { ...base, name: own(e.total ? "ev_lunar_total" : "ev_lunar_partial"), begin: Math.max(e.u1, e.start), from: e.u1 - 12 * MIN, to: e.u4 + 12 * MIN, look: { az: m0.az, el: m0.el }, facts: [look(m0.az, m0.el), W.t("no_glasses")], marks: [[e.u1, W.t("starts")], [e.u2, W.t("copper")], [e.u3, W.t("light_back")], [e.u4, W.t("over")]].filter((q) => q[0]), row: even(e.u1, e.u4), note: W.t("note_shadow"),
      at: (t) => ({ ...spot(t), line: t < e.u1 ? own("lunar_before", { start: clock(e.u1) }) : t > e.u4 ? own("lunar_after", { end: clock(e.u4) }) : e.u2 && t >= e.u2 && t <= e.u3 ? own("lunar_total", { total_end: clock(e.u3) }) : own(t < e.max ? "lunar_in" : "lunar_out"), dark: ease(1.6 - Math.max(0, e.sep(t) - e.umbra + 1)) }) };
  }
  if (id === "solar") {
    const spot = (t) => { const b = L.bite(t, lat, lon); return { bx: b.x, by: -b.y, k: b.k, covered: b.covered, el: b.el }; }, sun = sunAt(best, lat, lon);
    return { ...base, name: own("ev_solar"), look: { az: sun.azimuth, el: sun.height }, facts: [look(sun.azimuth, sun.height), W.t("glasses")], marks: [[e.start, W.t("starts")], [best, `${Math.round(e.covered * 100)}%`], [e.end, W.t("over")]], row: even(e.start, e.end),
      at: (t) => { const b = spot(t); return { ...b, dark: ease((b.covered - 0.35) / 0.65), line: t < e.start ? own("solar_before", { start: clock(e.start) }) : t > e.end ? own("solar_after", { end: clock(e.end) }) : own("solar_during", { covered: Math.round(b.covered * 100) }) }; } };
  }
  if (id === "super") {
    const here = moon(clamp(now, e.start, e.end));
    return { ...base, name: own("ev_super"), best: Math.min(e.start + 2.1 * HOUR, (e.start + e.end) / 2), long: 34, from: e.start - 10 * MIN, to: e.end + 5 * MIN, look: { az: here.az, el: here.el }, small: e.km / e.far.km, facts: [own("super_a", { percent: Math.round((e.far.km / e.km - 1) * 100) }), W.t("away", { distance: W.km(e.km) })], marks: [[e.start, own("label_rises")], [(e.start + e.end) / 2, own("label_top")], [e.end, W.t("sets")]], span: [e.start, e.end], note: W.t("note_smallest"),
      at: (t) => { const m = moon(t); return { ...m, line: t < e.start ? W.t("rises_at", { time: clock(e.start) }) : where(m.az, Math.max(0, m.el)) }; } };
  }
  if (id === "shine") return { ...base, name: own("ev_shine"), from: e.start, to: e.end, look: { az: e.az, el: 12 }, facts: [own("shine_a"), W.t("moon_lit", { n: Math.round(m0.lit * 100) })], marks: [[e.start, W.t("from")], [e.end, W.t("until")]], at: (t) => ({ ...moon(t), line: own(e.evening ? "shine_evening" : "shine_morning", { direction: W.side(e.az) }) }) };
  if (id === "meteor") {
    const hours = Array.from({ length: 29 }, (_, i) => { const t = e.night.dusk + ((e.night.dawn - e.night.dusk) * i) / 28; return { t, rate: e.rate(t) }; });
    return { ...base, name: own(`shower_${e.shower}`), from: e.start - 2 * HOUR, to: e.end + 0.5 * HOUR, hours, look: { az: 45, el: 45 }, facts: [own("meteor_b", { rate: Math.round(e.best), moon_lit: Math.round(e.lit * 100) }), W.t("lie_back")], marks: [[e.start, W.t("best_from")], [e.end, W.t("until")]], span: [hours[0].t, hours[28].t], at: (t) => ({ ...starAt(t, lat, lon, ...e.radiant), rate: e.rate(t), line: own("meteor_a", { start: clock(e.start), end: clock(e.end) }) }) };
  }
  const [p, q] = e.planets;
  return { ...base, name: own("ev_pair", { planet1: own(`planet_${p}`), planet2: own(`planet_${q}`) }), names: [own(`planet_${p}`), own(`planet_${q}`)], from: e.start, to: e.end, look: { az: e.az, el: 20 }, facts: [own("pair_a", { separation: W.num(e.sep, 1) }), W.t("moon_wide"), W.t("binoculars")], marks: [[e.start, W.t("from")], [e.end, W.t("until")]], sep: e.sep,
    at: (t) => ({ a: planetAt(p, t, lat, lon), b: planetAt(q, t, lat, lon), line: own(e.evening ? "pair_evening" : "pair_morning", { direction: W.side(e.az), start: clock(e.start), end: clock(e.end) }) }) };
}
/* The next thing worth a look, for one line of text */
function soonOf(list, { now, tz, W, clock }) {
  const e = list.filter((q) => q.end > now && q.start < now + 10 * DAY).sort((a, b) => a.start - b.start)[0]; if (!e) return null;
  const L = LIB.lunar, own = (k, v) => W.of("lunar", k, v), planet = (k) => own(`planet_${k}`), days = L.dayNumber(e.allDay ? e.t : e.start, tz) - L.dayNumber(now, tz), time = clock(e.start);
  const name = { lunar: () => own(e.total ? "ev_lunar_total" : "ev_lunar_partial"), meteor: () => own(`shower_${e.shower}`), pair: () => own("ev_pair", { planet1: planet(e.planets[0]), planet2: planet(e.planets[1]) }), occ: () => own("ev_occ", { planet: planet(e.planet) }), season: () => own(`ev_season_${["spring", "summer", "autumn", "winter"][e.quarter]}`) }[e.id];
  return { id: e.id, color: L.COLORS[e.id], name: name ? name() : own(`ev_${e.id}`), when: e.allDay && days <= 1 ? W.t(days < 1 ? "today" : "tomorrow") : e.start <= now ? W.t("now_until", { time: clock(e.end) }) : days === 0 ? W.t("today_at", { time }) : days === 1 ? W.t("tomorrow_at", { time }) : W.t("in_days", { n: days }) };
}


/* ------------------------------------------------------------------ */
/* The card every dashboard starts from. It brings a Scene:            */
/*   new Scene(host, card)  builds its page inside host                */
/*   data(D)                takes new values                           */
/*   need(w, room, K)       the height it needs for a width            */
/*   size(w, h)             takes its size                             */
/*   frame(dt, K, V)        one picture. K: how much of each part is   */
/*                          there (0 to 1), V: the same for each look  */
/* ------------------------------------------------------------------ */
/* No card is ever higher than this, whatever happens around it */
const LIMIT = 4000;
const STAGE = `
  :host{display:block;font-family:var(--elements-font,inherit)}:host([fits]),:host([fits]) ha-card{height:100%}
  *{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
  ha-card{position:relative;display:block;overflow:hidden;transition:none}
  .stage{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;transform-origin:0 0;color:#fff;background:#0b1a38}
  .stage p,.stage h1,.stage h2,.stage h3{margin:0;font-weight:400}
  .msg{padding:16px;font-size:14px;line-height:1.45}
  [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
  .days svg{display:block;width:28px;height:28px;margin:0 0 2px -3px}.days .c{fill:#fff}.days .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
`;
/* Round corners, for tablets that are too old to know them */
const pill = (g, x, y, w, h, r) => (g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h));
const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
class Dashboard extends WeatherCard {
  constructor() {
    super();
    const root = this.shadowRoot, { Scene } = this.constructor;
    root.innerHTML = `<style>${STAGE}${Scene.CSS}</style><ha-card><div class="stage" id="stage"></div><div class="msg" id="msg" hidden></div></ha-card>`;
    this._$ = { card: root.querySelector("ha-card"), stage: root.getElementById("stage"), msg: root.getElementById("msg") };
    this.W = new Words(this); this._memo = {}; this._read = 0; this._pace = []; this._dots = 1; this.scene = new Scene(this._$.stage, this);
  }

  /* ---- Home Assistant card API ---- */
  setConfig(config) {
    const plants = plantsOf(config || {}), { height } = config || {};
    if (known(height) && height !== "" && height !== "auto" && !(+height >= 200)) throw new Error(`height: "${height}" is not valid. Use auto, or a number of pixels from 200`);
    this._plants = plants; this._read = 0; super.setConfig(config); this._space();
  }
  set hass(hass) {
    const old = this._hass; super.hass = hass;
    if (old && (this._plants || []).some((p) => old.states[p.entity] !== hass.states[p.entity])) this._update();
  }
  /* A dashboard is as wide as it can be */
  getGridOptions() { return { columns: "full", min_columns: 6, rows: "auto", min_rows: 6 }; }
  static getStubConfig(hass) { return findAll(hass); }

  /* Home Assistant says what kind of place it is: "panel", "grid" for the sections, or nothing */
  get layout() { return this._layout; }
  set layout(v) { if (v !== this._layout) { this._layout = v; this._space(); } }

  /* ---- Life cycle ---- */
  connectedCallback() {
    this._place = null; super.connectedCallback(); this._ro.observe(this._$.card);
    /* On a phone the window gets higher while somebody scrolls down. That is no reason to change anything. */
    this._again = () => { const p = this._place; if (!p || p.view !== window.innerWidth || !document.documentElement.scrollTop) this._space(); };
    window.addEventListener("resize", this._again); this._space();
    /* What is above the card may still be on its way */
    this._looks = [300, 1500].map((ms) => setTimeout(() => this._space(), ms));
  }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener("resize", this._again); (this._looks || []).forEach(clearTimeout); clearTimeout(this._late); this._late = 0; cancelAnimationFrame(this._soon); }
  _watch() { const c = this._config; if (c && this._hass && this.isConnected) this._forecast.watch(this._hass, c.parts.includes("forecast") ? c.weather_entity : null); }

  /* ---- Its size ----
     The card says how high it is, in pixels, and nothing around it can change that. The number comes from its width, the window, its place on the page
     and the settings, never from the height that it has at the moment, and never from "100%": the card gallery, edit mode and the sections make their boxes
     as high as the card, plus a border or a bar. A card that follows its box there grows and grows. Only in a section with a fixed number of rows ("fits")
     the box has a height of its own: the card fills it, but never gets higher than these rows. */
  _sized() { cancelAnimationFrame(this._soon); this._soon = requestAnimationFrame(() => { const p = this._place; if (!p || p.w !== this._$.card.clientWidth) return this._space(); p.h = 0; this._show(); }); }
  _show() { if (this.D) { this._paint(0); this._run(); } else this._update(); }
  _space() {
    const { card } = this._$, c = this._config, w = card.clientWidth; if (!c || !w || !this.isConnected) return;
    const own = +c.height || 0, rows = own ? 0 : this._rows(), view = window.innerWidth, at = [view, window.innerHeight, own, rows].join(), now = Date.now(), old = this._place && this._place.at === at ? this._place : { since: now, turns: 0, hold: 0 }, { last } = old;
    const p = (this._place = { ...old, at, view, w, own, rows, h: 0, edge: card.offsetHeight - card.clientHeight, fill: own || rows ? 0 : this._rest(w) });
    /* A scroll bar takes some of the width. That may change the height, and that may take the scroll bar away again, many times in a second: then the card stays as high as it was. */
    if (old.w && old.w !== w) {
      const back = last && last.w === w && last.fill === p.fill && Math.abs(old.w - w) <= 20 && now - old.since < 400;
      Object.assign(p, { since: now, turns: back ? old.turns + 1 : 0, last: { w: old.w, tall: old.tall, fill: old.fill } }); if (p.turns > 2) p.hold = Math.max(old.tall, last.tall);
    }
    this._width = w; this._show();
  }
  /* A section with a fixed number of rows: this high */
  _rows() {
    const c = this._config, n = +((c.grid_options || {}).rows ?? (c.layout_options || {}).grid_rows); if (this.layout !== "grid" || !(n > 0)) return 0;
    const css = getComputedStyle(this), px = (name, or) => { const v = parseFloat(css.getPropertyValue(name)); return Number.isNaN(v) ? or : v; }, gap = px("--row-gap", 8); return Math.round(Math.max(n, this.getGridOptions().min_rows) * (px("--row-height", 56) + gap) - gap);
  }
  /* The rest of the window below its upper edge, when it stands at the top of a view and goes nearly from side to side. The way up leads out of every shadow root.
     In a dialog, such as the gallery or the settings, the window is not its place. */
  _rest(w) {
    const page = document.documentElement, tall = Math.min(page.clientHeight, LIMIT); let top = this.getBoundingClientRect().top, under = 0;
    for (let n = this; (n = n.assignedSlot || n.parentNode || n.host);) if (n.nodeType === 1) {
      const s = getComputedStyle(n); if (this.layout !== "panel" && (n.localName === "dialog" || s.position === "fixed")) return 0;
      top += n.scrollTop; for (const k of ["paddingBottom", "borderBottomWidth", "marginBottom"]) under += parseFloat(s[k]) || 0;
    }
    return top < tall * 0.35 && w > page.clientWidth * 0.6 ? Math.max(0, Math.floor(tall - Math.max(0, top) - under)) : 0;
  }
  _measure() {
    const p = this._place, { scene } = this, { card, stage } = this._$; if (!p) return;
    /* Its height. With rows the section gives it (0 here). If that doesn't reach the card, it takes the same number itself. */
    let tall = p.own || (p.alone ? p.rows : 0);
    if (!p.own && !p.rows) {
      const need = Math.min(LIMIT / 2, Math.ceil(scene.need(p.w, Math.max(0, p.fill - p.edge)) + p.edge)) || 600;
      /* On a wide screen that is only a little too low, everything gets a little smaller instead of scrolling */
      tall = Math.max(p.fill, p.w >= 820 && p.fill > need * 0.85 ? 0 : need, need > p.hold - 60 ? p.hold : 0);
    }
    if (tall !== p.tall) { p.tall = tall; p.h = 0; Object.assign(card.style, tall ? { height: `${tall}px`, maxHeight: "" } : { height: "", maxHeight: `${p.rows}px` }); this.toggleAttribute("fits", !tall); }
    /* What is left of it for the picture, inside of the border */
    if (!p.h) { p.h = card.clientHeight; if (p.rows && !p.alone && p.h < 40) { p.alone = true; return this._measure(); } }
    const H = Math.max(p.h, 200), z = this._zoom(p.w, H), W = Math.round(p.w / z), h = Math.round(H / z);
    if (W !== scene.w || h !== scene.h || z !== scene.z) {
      this._view = { h: p.h }; this._pace = []; scene.z = z; stage.style.setProperty("--vw", `${W / 100}px`); stage.style.setProperty("--vh", `${h / 100}px`);
      Object.assign(stage.style, z < 1 ? { right: "auto", bottom: "auto", width: `${W}px`, height: `${h}px`, transform: `scale(${p.w / W})` } : { right: "", bottom: "", width: "", height: "", transform: "" }); scene.size(W, h);
    }
    scene.lay();
  }
  /* A place with a fixed height that is too small for everything: the whole picture gets smaller, instead of words on top of each other */
  _zoom(w, h) {
    const key = `${w} ${h}`, fits = (z) => { const H = Math.round(h / z); return this.scene.need(Math.round(w / z), H) <= H + 2; }, old = this._zoomed; if (old && old.key === key && fits(old.z)) return old.z;
    let z = 1; while (z > 0.4 && !fits(z)) z = Math.round((z - 0.05) * 100) / 100; this._zoomed = { key, z }; return z;
  }

  /* ---- What it has to load. The strikes and their distance are steps, not averages. ---- */
  want(now, tz) {
    const c = this._config, on = (k) => c.parts.includes(k), early = Math.min(dayStart(now, tz), now - DAY) - 15 * MIN, list = [], add = (key, from, raw) => { if (c[key]) list.push({ id: c[key], from, raw }); };
    if (on("temperature") || on("feels_like")) add("temp_entity", dayStart(now, tz, c.preview_event === "none" ? -2 : -3) - (c.preview_event === "none" ? 15 * MIN : 0));
    if (on("feels_like")) { if (c.feels_source === "station") add("feels_entity", early); add("humidity_entity", early); if (!on("wind")) add("wind_entity", early); if (c.feels_source === "sun") add("globe_entity", early); }
    if (on("wind")) { add("wind_entity", early); add("direction_entity", now - DAY, true); }
    if (on("rain")) add("rate_entity", early);
    if (on("lightning")) { add("strikes_entity", early, true); add("distance_entity", early, true); }
    return list;
  }
  _even(id, list, now) {
    const c = this._config; if (id !== c.strikes_entity && id !== c.distance_entity) return super._even(id, list, now);
    return list.map((s) => ({ t: (s.lu || s.lc) * 1000, v: parseFloat(s.s) })).filter((s) => s.t).map((s) => ({ t: s.t, v: Number.isNaN(s.v) ? null : this._base(id, s.v) }));
  }
  /* Things that change slowly are worked out once */
  _once(name, key, make) { const m = this._memo[name]; if (m && m.key === key) return m.value; const value = make(); this._memo[name] = { key, value }; return value; }

  /* ---- All values, in °C, km/h, mm and km ---- */
  model(real, tz) {
    const c = this._config, W = this.W, S = this._hass.states, L = LIB.lunar, P = this._hass.config || {}, home = known(P.latitude) && known(P.longitude), lat = home ? P.latitude : 50, lon = home ? P.longitude : 10;
    const clock = (t) => (known(t) ? this._time(t, tz) : ""), trial = home && c.preview_event !== "none" ? this._once("trial", [c.preview_event, L.dayNumber(real, tz), lat, lon, tz, c.iss_entity].join(), () => this._trial(c.preview_event, real, lat, lon, tz)) : null, now = trial ? trial.at : real;
    const midnight = dayStart(now, tz), next = dayStart(now, tz, 1), step = (next - midnight) / N, hourOf = (t) => ((t - midnight) / (next - midnight)) * 24, today = parts(now, tz), at = (o) => hourOf(wallTime(today.year, today.month, today.day, o, tz)), grid = (f) => Array.from({ length: N + 1 }, (_, i) => f(midnight + i * step, i));
    /* A trial shows a night of its own, with the weather of the last days at the same hour */
    const back = trial ? Math.ceil((now - real) / DAY) * DAY : 0, list = (key) => (back ? this._list(key).map((q) => ({ ...q, t: q.t + back })) : this._list(key)), live = (key) => { const v = this._get(key); return back && known(v) ? around(list(key), now) ?? v : v; };
    const day = (l, n = 0) => { const a = n ? dayStart(now, tz, -n) : midnight, b = n ? dayStart(now, tz, 1 - n) : next, half = (b - a) / N / 2; return slots(l, a - half, b + half, N + 1).map((v, i) => (!n && a + i * step > now ? null : v)); };

    /* Temperature: today, yesterday and the day before. Without a sensor the hills are only hills. */
    const T = list("temp_entity"), said = live("feels_entity"), t = live("temp_entity"), rh = live("humidity_entity"), air = known(t), wave = (n) => (_, i) => 5 + 2.4 * Math.sin((i / N) * TAU * 1.3 + n * 1.9) + 1.1 * Math.sin((i / N) * TAU * 3.1 + n);
    const days = air ? [0, 1, 2].map((n) => day(T, n)) : [0, 1, 2].map((n) => grid(wave(n)).map((v, i) => (!n && midnight + i * step > now ? null : v))), here = air ? t : known(said) ? said : days[0].filter(known).pop();
    if (days[0].filter(known).length < 2) days[0] = grid((q) => (q <= now ? here : null));
    const old = air ? around(T, now - DAY, 40 * MIN) : null, span = air ? range(T, midnight, now) : null, ahead = trial ? null : this._ahead(real, tz, step, here), all = [...days.flat(), ...(ahead ? ahead.list : []), here].filter(known);

    /* What it feels like: with the black globe, without it, or as the station says */
    const F = LIB.temperature, speed = live("wind_entity"), globe = c.feels_source === "sun" ? live("globe_entity") : null, size = clamp(+c.globe_size || 60, 20, 400) / 1000, felt = air && known(rh) ? F.perceive(t, rh, speed || 0, globe, size) : null, station = known(said) && (c.feels_source === "station" || !felt);
    const V = day(list("wind_entity")), feels = station ? day(list("feels_entity")) : felt ? (([H, G]) => days[0].map((v, i) => (!known(v) || !known(H[i]) || (known(globe) && !known(G[i])) ? null : F.perceive(v, H[i], V[i] || 0, known(globe) ? G[i] : null, size).feels)))([day(list("humidity_entity")), known(globe) ? day(list("globe_entity")) : null]) : grid(() => null);
    const feel = station ? { now: said, sun: 0, wind: 0, damp: 0, station } : felt ? { now: felt.feels, sun: felt.sun || 0, wind: felt.wind || 0, damp: felt.damp || 0 } : { now: here, sun: 0, wind: 0, damp: 0 };

    /* Wind of now, and the wind rose of the last 24 hours */
    const gust = live("gust_entity"), dir = live("direction_entity"), B = LIB.wind, n = 144, rose = known(speed) && c.direction_entity ? B.roseOf(B.directions(list("direction_entity").filter((q) => known(q.v)), now - DAY, now, n), slots(list("wind_entity"), now - DAY, now, n)) : null;

    /* Rain: the quarter hours of today, and the totals */
    const R = list("rate_entity"), wet = slots(R, midnight, next, N).map((v, i) => (midnight + i * step > now ? null : v)), rate = live("rate_entity"), sum = c.rate_entity && R.length ? (wet.reduce((a, v) => a + (v || 0), 0) * step) / HOUR : null, fell = this._get("daily_entity") ?? sum, week = this._get("weekly_entity"), month = this._get("monthly_entity");

    /* Lightning: the strikes of today */
    const Z = LIB.lightning, time = S[c.time_entity] ? Date.parse(S[c.time_entity].state) : NaN, hits = c.strikes_entity ? Z.toStrikes(list("strikes_entity"), list("distance_entity")).filter((q) => q.t <= now) : [], storm = Z.read({ now, strikes: hits, time: Number.isNaN(time) ? null : time + back, midnight }), bolts = hits.filter((q) => q.t >= midnight).map((q) => ({ t: q.t, n: q.n, km: q.km ?? 20 })), last = hits[hits.length - 1];

    const cloud = this._cloud(rate > 0, storm.active), H = sunAt(now, lat, lon), place = [lat, lon].join(), soon = `${Math.floor(now / (10 * MIN))},${place}`, turn = (from, to, up) => {
      /* The next time that the sun crosses the horizon in one direction */
      for (let a = from; a < to; a += 15 * MIN) if (sunAt(a, lat, lon).height < -0.833 === up && sunAt(a + 15 * MIN, lat, lon).height < -0.833 !== up) { let b = a + 15 * MIN; for (let j = 0; j < 12; j++) { const q = (a + b) / 2; if (sunAt(q, lat, lon).height < -0.833 === up) a = q; else b = q; } return b; }
      return null;
    }, sun = this._once("sun", `${midnight},${place}`, () => { const path = grid((q) => sunAt(q, lat, lon).height), rise = turn(midnight, next, true), set = turn(midnight, next, false); return { path, rise, set, noon: known(rise) && known(set) && set > rise ? (rise + set) / 2 : midnight + path.indexOf(Math.max(...path)) * step }; }), again = this._once("again", soon, () => (H.height < -0.8 ? turn(now, now + 26 * HOUR, true) : null));
    const m = L.moon(now, lat, lon), moon = this._once("moon", soon, () => ({ ...nightOf(now, lat, lon), next: L.moonTimes(now, now + 30 * HOUR, lat, lon)[0] })), ring = this._once("ring", `${Math.floor(now / HOUR)}`, () => ({
      month: Array.from({ length: 31 }, (_, i) => { const q = L.moon(now + (i - 15) * DAY, lat, lon); return { off: i - 15, lit: q.lit, up: q.age < 180 }; }), full: L.phases(now - DAY / 2, now + 31 * DAY, 180)[0], fresh: L.phases(now - DAY / 2, now + 31 * DAY, 0)[0],
    }));
    const about = { now, lat, lon, tz, W, clock }, events = home ? this._once("events", `${Math.floor(now / (6 * HOUR))},${place},${tz}`, () => { const a = Math.floor(now / (6 * HOUR)) * 6 * HOUR; return L.findEvents(a - 1.2 * DAY, a + 10.5 * DAY, lat, lon, tz); }) : [], hit = trial ? trial.e : home ? this._hit(events, now, H.height, lat, lon) : null, event = hit ? eventOf(hit, about) : null;
    if (event) { event.quiet = !trial && ((!/solar|lunar/.test(event.id) && (cloud >= 0.85 || rate > 0)) || (event.id === "super" && now > event.start + 4 * HOUR)); event.veil = !trial && cloud >= 0.6 ? W.of("lunar", "cloud_note", { clouds: Math.round(cloud * 100) }) : ""; }

    const plants = this._garden(), title = esc(this._title()), date = (o, q = now) => esc(this._day(q, tz, o)), on = { sun: home, moon: home, temp: air, feels: known(felt || said ? feel.now : null), wind: known(speed), rain: [rate, fell, week, month].some(known), bolts: bolts.length > 0, plants: plants.length > 0, ahead: !!ahead };
    if (!Object.values(on).some(Boolean)) return null;
    return {
      now, trial: !!trial, midnight, step, hour: hourOf(now), hourOf, at, night: home ? H.height < -0.8 : false, south: lat < 0, cloud, place: title, time: clock(now), clock, half: this._ampm(), date: date({ weekday: "long", month: "long", day: "numeric" }), month: date({ month: "long" }), dayOf: (q) => date({ month: "long", day: "numeric" }, q), axis: (o) => esc(this._time(wallTime(today.year, today.month, today.day, o, tz), tz, true)), on, plants, event,
      sun: { ...sun, again, height: home ? H.height : 30, uv: this._get("uv_entity") }, sunAt: (q) => sunAt(q, lat, lon).height, moon: { height: m.el, azimuth: m.az, lit: m.lit, tilt: m.tilt, face: m.face, age: m.age, name: W.of("lunar", L.moonPhase(m.age)), ...moon, ...ring }, soon: event || !home ? null : soonOf(events, about, lat),
      temp: { now: here, days, lo: Math.min(...all), hi: Math.max(...all), diff: known(old) ? t - old : null, max: span ? Math.max(span.max.v, t) : here, min: span ? Math.min(span.min.v, t) : here, humid: rh }, feels: { ...feel, list: feels }, ahead: ahead || { list: grid(() => null), days: [], later: [] },
      wind: { now: (speed || 0) * 3.6, gust: known(gust) ? gust * 3.6 : null, blow: Math.max(known(gust) ? gust : (speed || 0) * 1.5, speed || 0) * 3.6, from: known(dir) ? dir : 270, known: known(dir), rose },
      rain: { now: rate || 0, list: wet, today: fell, week, month, deep: Math.max(month ?? 0, (week ?? 0) * (known(month) ? 1 : 2.5), (fell ?? 0) * (known(week) || known(month) ? 1 : 6)) },
      bolts: { list: bolts, near: bolts.filter((q) => now - q.t <= HOUR), count: bolts.reduce((a, q) => a + q.n, 0), last: last ? { t: last.t, km: last.km ?? 20, known: known(last.km) } : null, active: storm.active, word: Z.titleOf(storm) },
    };
  }
  /* Clouds from 0 to 1 */
  _cloud(raining, storm) { const s = this._hass.states[this._config.weather_entity], v = s ? (s.attributes || {}).cloud_coverage : null, k = known(v) && !Number.isNaN(+v) ? +v : s ? CLOUDS[s.state] : undefined; return known(k) ? clamp(k / 100) : storm ? 0.95 : raining ? 0.9 : 0.25; }
  _garden() {
    const G = LIB.plant, S = this._hass.states;
    return this._plants.map((p, i) => {
      const s = S[p.entity], v = s ? parseFloat(s.state) : NaN; if (Number.isNaN(v)) return null;
      const name = p.name || G.shortName((s.attributes || {}).friendly_name || p.entity), kind = p.plant && p.plant !== "auto" ? p.plant : G.guess(`${name} ${p.entity}`.replace(/_/g, " ")), limits = G.limitsOf(G.DEFAULTS, p), health = G.healthOf(v, limits, "smooth"), hangs = (G.KINDS[kind] || {}).trail;
      /* Everybody stands here. Leaves that hang get a tall vase. */
      const look = { plant: kind, place: hangs ? "tall" : G.homeOf(kind, p).place, mount: "none", health, moisture: clamp(v / 100), color: p.color, pot_color: p.pot_color, seed: i + 3, flip: i % 2 > 0 };
      return { id: p.entity, name: esc(name), wet: clamp(v, 0, 100), dry: v < limits.dry, svg: this._once(`plant ${i}`, JSON.stringify(look), () => G.drawPlant(look).svg) };
    }).filter(Boolean);
  }
  /* The forecast: the rest of today, and the days after it. null without one. It starts from what the station says now,
     and comes to its own values within six hours: no service knows your garden as well as you do. */
  _ahead(now, tz, step, here) {
    const f = this._forecast, days = f.days(now, tz, 8).filter((d) => d.i); if (!days.length) return null;
    const a = dayStart(now, tz), list = f.line(a, dayStart(now, tz, 1), N + 1), [first] = f.line(now, now + HOUR, 2), gap = known(first) && known(here) ? here - first : 0;
    const week = days.map((d) => ({ cond: d.cond, hi: d.hi, lo: d.lo, mm: d.rain, short: esc(this._day(d.from + 12 * HOUR, tz, { weekday: "short" })) }));
    return { list: list.map((v, i) => { const t = a + i * step; return t < now || !known(v) ? null : v + gap * (1 - ease((t - now) / (6 * HOUR))); }), days: week.slice(0, 4), later: week.slice(4) };
  }
  /* What can be seen right now, or in a moment */
  _hit(events, now, sun, lat, lon) {
    const c = this._config, S = this._hass.states, L = LIB.lunar, list = [...events], s = S[c.aurora_entity], v = s ? parseFloat(s.state) : NaN, pass = S[c.iss_entity] && L.nextPass((S[c.iss_entity].attributes || {}).passes, now - 20e3);
    if (!Number.isNaN(v)) { const percent = /%/.test((s.attributes || {}).unit_of_measurement || ""), needed = percent ? 20 : L.kpNeeded(lat, lon); if (v >= needed && sun < -6) list.push({ id: "aurora", uid: "aurora", level: v, needed, max: percent ? 100 : 9 }); }
    if (pass) list.push(pass);
    for (const id of EVENTS) { const e = list.find((q) => { if (q.id !== id) return false; const [a, b] = timesOf(q); return now >= a && now <= b; }); if (e) return e; }
    return null;
  }
  /* For the preview in the settings: the next time that an event happens */
  _trial(id, now, lat, lon, tz) {
    const L = LIB.lunar, dark = () => { for (let t = now; t < now + 26 * HOUR; t += 10 * MIN) if (sunAt(t, lat, lon).height < -9) return t; return now; };
    if (id === "aurora") { const needed = L.kpNeeded(lat, lon); return { e: { id, uid: id, level: Math.min(9, needed + 1.3), needed, max: 9 }, at: dark() + HOUR }; }
    if (id === "iss") { const s = this._hass.states[this._config.iss_entity], t = dark(), e = (s && L.nextPass((s.attributes || {}).passes, now)) || { id, uid: id, start: t, max: t + 170e3, end: t + 330e3, from: [258, 10], top: [338, 62], to: [74, 12] }; return { e, at: e.max }; }
    for (let a = now; a < now + 2600 * DAY; a += 200 * DAY) { const e = L.findEvents(a, a + 200 * DAY, lat, lon, tz, [id]).find((q) => q.end > now); if (e) return { e, at: id === "super" ? Math.min(e.start + 2.1 * HOUR, (e.start + e.end) / 2) : id === "shine" ? lerp(e.start, e.end, 0.35) : clamp(e.max || e.t, e.start, e.end) }; }
    return null;
  }

  /* ---- Building it ---- */
  _update() {
    if (!this._config || !this._hass || !this.isConnected || !this._width) return;
    /* A station sends its values one after the other: take them together */
    const wait = this.D ? 250 - (Date.now() - this._read) : 0; if (wait > 0 && wait <= 250) { this._late = this._late || setTimeout(() => { this._late = 0; this._update(); }, wait); return; }
    this._read = Date.now(); const now = this._now, tz = this._tz, D = (this.D = this.model(now, tz)), $ = this._$;
    $.msg.hidden = !!D; $.stage.hidden = !D; $.stage.classList.toggle("quiet", this._stillNow()); this._load(now, tz); if (!D) { put($.msg, esc(this._raw("no_sensor"))); $.card.style.height = "auto"; if (this._place) this._place.tall = -1; return; }
    /* An event that is over, or has to make room for the next one, leaves softly */
    const was = this._shown; if (was && this.K && this.K.sky > 0 && !D.trial && !was.trial && (!D.event || D.event.uid !== was.event.uid)) { D.then = D.event; D.event = was.event; D.leaving = true; } this._shown = D.event ? { event: D.event, trial: D.trial } : null;
    const to = this._aims(), first = !this.K; if (first) { this.K = { ...to.K }; this.V = { ...to.V }; }
    this.scene.data(D); this._measure(); this._paint(0); this._run(); this._$.stage.querySelector("canvas").setAttribute("aria-label", this.W.aloud(D, to.K));
  }
  /* Where every part and every look is going: 1 or 0 */
  _aims() {
    const c = this._config, D = this.D, { LOOKS } = this.constructor, K = Object.fromEntries(Object.entries(PARTS).map(([name, k]) => [k, c.parts.includes(name) && D.on[k] ? 1 : 0])), V = {}; K.sky = D.event && !D.leaving ? 1 : 0;
    for (const [option, looks] of Object.entries(LOOKS)) { const pick = option === "events" && D.event && D.event.quiet ? "line" : c[option]; for (const k of looks) V[k] = k === pick ? 1 : 0; }
    return { K, V };
  }
  _paint(dt) {
    const { D, scene, K, V } = this; if (!D || !scene.w || (!dt && this._raf)) return;
    /* Parts and looks come and go softly, the others take their room */
    const to = this._aims(), soft = dt ? 1 - Math.exp(-dt * 7) : 1; for (const [now, aim] of [[K, to.K], [V, to.V]]) for (const k in aim) now[k] = Math.abs(aim[k] - now[k]) < 0.004 ? aim[k] : lerp(now[k], aim[k], soft);
    if (D.leaving && !K.sky) { D.event = D.then || null; D.leaving = false; this._shown = D.event ? { event: D.event, trial: false } : null; scene.data(D); if (!dt) return this._paint(0); }
    this._measure(); DPR = clamp(window.devicePixelRatio || 1, 1, 2) * this._dots; scene.frame(dt, K, V);
    /* The words on this picture may need more room, or less */
    this._measure(); if (!scene._key) scene.frame(0, K, V); if (dt) this._ease();
  }
  /* A slow device gets fewer dots instead of a stuttering picture */
  _ease() {
    const now = Date.now(), p = this._pace; p.push(now); if (p.length < 60) return; const each = (now - p[0]) / (p.length - 1); this._pace = [];
    if (each > (this._config.motion === "calm" ? 75 : 48) && each < 400 && (window.devicePixelRatio || 1) * this._dots > 0.8) { this._dots *= 0.75; scene_fresh(this.scene); }
  }
}
const scene_fresh = (scene) => scene.size(scene.w, scene.h);

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */
/* What both dashboards ask for, one group for each part of the weather. looks: the choices of the dashboard itself. */
const formOf = (looks) => (p, c, ready) => {
  const all = (...names) => names.map((k) => p.sensor(`${k}_entity`)), sky = { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } };
  return [
    p.group("_look", "mdi:palette", [p.grid(...looks.map((k) => p.choice(k)), p.choice("motion"), p.choice("language")), { name: "height", selector: { text: {} } }], ready),
    p.group("_show", "mdi:format-list-bulleted", [p.many("parts"), p.choice("preview_event")]),
    p.group("parts_temperature", "mdi:thermometer", [...all("temp", "humidity", "globe", "feels"), p.choice("feels_source"), ...(c.feels_source === "sun" ? [p.number("globe_size", 20, 400, 1, "mm")] : []), p.choice("units")], !ready),
    p.group("parts_wind", "mdi:weather-windy", [...all("wind", "gust", "direction"), p.choice("wind_units")], !ready),
    p.group("parts_rain", "mdi:weather-rainy", all("rate", "daily", "weekly", "monthly"), !ready),
    p.group("parts_lightning", "mdi:flash", all("strikes", "distance", "time")),
    p.group("_sky", "mdi:weather-night", [sky, ...all("uv", "aurora", "iss")]),
  ];
};
/* Two forms, and between them the plants: the same list as in the settings of the plants card */
const editorFor = (Card) => class extends HTMLElement {
  setConfig(config) { this._config = { ...config, plants: plantsOf(config) }; this._render(); }
  set hass(hass) { this._hass = hass; this._render(); }
  _place() { return (this._hass.config || {}).location_name || ""; }
  /* A form always sends everything that it knows, the defaults too */
  _changed(value) { const v = { ...value, name: value.name || "", plants: this._config.plants }; if (v.name === this._place()) delete v.name; if (+v.height) v.height = +v.height; this._send(v); }
  _send(value) {
    const { plants } = LIB.plant.tidy({ plants: value.plants }), config = tidyConfig(Card.spec, { ...value, plants: plants.map((p) => (Object.keys(p).length === 1 ? p.entity : p)) });
    this.setConfig(config); this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  _render() {
    if (!this._config || !this._hass) return;
    const S = Card.spec, lang = languageOf(this._hass.language), c = this._config, data = { ...S.defaults, ...c }, key = [lang, data.feels_source].join();
    if (!this._forms) {
      const form = () => { const f = document.createElement("ha-form"); f.addEventListener("value-changed", (e) => { e.stopPropagation(); this._changed(e.detail.value); }); return f; }, box = document.createElement("div");
      this._forms = [form(), form()]; box.className = "plants"; for (const n of [this._forms[0], box, this._forms[1]]) this.append(n); this._plants = new LIB.plant.PlantList(box, MOST, (plants) => this._send({ ...this._config, plants }), true);
    }
    if (key !== this._made) {
      const p = formParts(S, lang), { E, X } = p; this._made = key; this._ready = this._ready === undefined ? !!(c.temp_entity || c.wind_entity) : this._ready;
      this._forms[0].schema = [{ name: "name", selector: { text: {} } }, p.toggle("show_header"), ...S.form(p, data, this._ready)]; this._forms[1].schema = Object.keys(S.groups).map((g) => p.words(g, "mdi:format-text"));
      for (const f of this._forms) { f.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name); f.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined); }
    }
    this._plants.show(this._hass, c.plants);
    const text = Object.fromEntries(Object.keys(S.options).filter((k) => !Array.isArray(data[k])).map((k) => [k, String(data[k])]));
    for (const f of this._forms) { f.hass = this._hass; f.data = { ...data, ...text, height: String(data.height), name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} }; }
  }
};
/* The words that both dashboards share. The names of sensors, parts and events come from the other cards. */
const { TEXTS, EDITOR } = wordsOf("dashboard");
for (const lang of Object.keys(EDITOR)) {
  const E = Object.assign({}, ...["solar", "lunar", "rain", "lightning", "temperature", "wind"].map((k) => wordsOf(k).EDITOR[lang])), name = (k) => LIB[k].CARD[lang].name, X = LIB.lunar.TEXTS[lang];
  EDITOR[lang] = {
    ...E, parts_sun: name("solar"), parts_temperature: name("temperature"), parts_feels_like: LIB.temperature.TEXTS[lang].feels_like, parts_wind: name("wind"), parts_rain: name("rain"), parts_lightning: name("lightning"), parts_plants: name("plant"),
    feels_source_sun: E.feels_sun, feels_source_shade: E.feels_shade, feels_source_station: E.feels_station, ...Object.fromEntries(["solar", "super", "shine", "aurora", "iss"].map((k) => [`preview_event_${k}`, X[`ev_${k}`]])), preview_event_lunar: X.ev_lunar_total, ...EDITOR[lang],
  };
}
const textsLike = (test) => Object.keys(TEXTS.en).filter((k) => test.test(k)), GROUPS = {
  weather: textsLike(/^(same|warmer|colder|than|today_span|tip|own|rain|rate|away|strikes)/), sky: textsLike(/^(sun|moon_lit|lit|today$|today_at|tomorrow|now|in_|visible|rises|gone|high|where|look)/),
};
GROUPS.events = Object.keys(TEXTS.en).filter((k) => !GROUPS.weather.includes(k) && !GROUPS.sky.includes(k));
/* looks: the choices that only this dashboard has */
const specOf = (id, tag, looks, defaults) => ({ tag, card: wordsOf(id).CARD, texts: TEXTS, groups: GROUPS, editor: EDITOR, options: { ...looks, ...DASH.options }, defaults: { ...defaults, ...DASH.defaults }, sensors: DASH.sensors, form: formOf(Object.keys(looks)), editorOf: editorFor });

/* The sky of the landscape: three sizes of moon, and the events. An event can take over the whole scene, join in at its true place,
   or stay a single line of text. V holds how much of each look is on (0 to 1), so that looks melt into each other. */
const SkyPart = {
  /* ---- The moon ---- */
  moonAt(G, K, V) {
    const { D, w, h } = this, { wide, k } = G, { dark } = this.L, M = D.moon, giant = V.giant * dark, big = V.big + V.giant * (1 - dark), x0 = along(M.azimuth, M.north) * w;
    const R = [(wide ? 32 : 20) * k, wide ? clamp(h * 0.098, 58, 104) : 46 * k, wide ? Math.min(h * 0.24, w * 0.16) : w * 0.33], r = (R[0] * V.small + R[1] * big + R[2] * giant) * K.moon;
    const y0 = lerp(this.arc(G, M.height, x0), G.S(M.height, x0), V.small), xg = lerp(wide ? 0.42 : 0.4, wide ? 0.58 : 0.6, clamp(along(M.azimuth, M.north) * 2 - 0.5)) * w, hy = G.hill(xg), yg = lerp(hy + R[2] * 0.15, wide ? R[2] * 1.24 + 30 : hy - R[2] * 0.5, clamp(M.height / 42) ** 0.6);
    return { x: lerp(x0, xg, giant), y: lerp(y0, yg, giant), r, giant, big, hero: big + giant };
  },
  arc(G, el, x) { const y = G.hill(x), roof = G.wide ? clamp(this.h * 0.098, 58, 104) + 34 : 310 * G.k; return el <= 0 ? y - el * 9 : y - (y - roof) * Math.min(1, el / 64) ** 0.64; },
  moon(g, G, K, V) {
    const { D } = this, { dark, gray, sky } = this.L, M = D.moon, E = D.event, over = this.E; if (K.moon < 0.02) return null;
    const p = this.moonAt(G, K, V), { x, y, r, giant, hero } = p, a = 1 - over, cloud = 1 - gray * 0.55; this.moonPath(g, G, K, V, a); if (M.height < -3 || a < 0.02) return null;
    if (dark > 0.05) { glow(g, x, y, r * lerp(3.4, 2.1, giant), "#fff0cf", 0.42 * dark * lerp(0.35, 1, M.lit) * a * cloud); if (V.small > 0.02) for (let i = 3; i; i--) disc(g, x, y, r * (1 + i * 0.5), rgba("#fff3cf", 0.04 * dark * V.small * a)); }
    if (giant > 0.02) this.month(g, G, p, a);
    const warm = ease((14 - M.height) / 16) * dark, state = E && E.id === "lunar" && this.join > 0.02 ? E.at(D.now) : null;
    g.globalAlpha = a * lerp(0.82, 1, dark) * cloud;
    if (state) { glow(g, x, y, r * 2.6, "#e2602c", 0.5 * state.dark); shadowed(g, x, y, r, state); }
    else if (hero > 0.02) bigMoon(g, x, y, r, { lit: M.lit, tilt: M.tilt, face: M.face, off: dark > 0.3 ? mix(sky[0], "#59639c", 0.28) : null, shine: dark * lerp(0.05, 0.42, ease((0.25 - M.lit) / 0.2)), tint: dark < 0.4 ? "#eef5fb" : warm > 0.02 ? mix("#ffffff", "#ffbf73", warm) : null });
    else moonDisc(g, x, y, r, { lit: M.lit, tilt: M.tilt, on: dark > 0.4 ? "#fdf0cb" : "#f3f7fb", off: dark > 0.4 ? mix(sky[0], "#4a5288", 0.5) : null });
    g.globalAlpha = 1; return { ...p, power: dark * lerp(0.25, 1, M.lit) * a * cloud * hero, color: state ? mix("#fff0cf", "#ff8a4c", state.dark) : mix("#fff0cf", "#ffc27a", warm) };
  },
  /* Its way through the night, from rising to setting */
  moonPath(g, G, K, V, a) {
    const { D, w } = this, M = D.moon, on = V.big * K.moon * a * this.L.dark; if (on < 0.02 || !M.way) return; const P = M.way.map((q) => { const x = along(q.az, M.north) * w; return { t: q.t, p: [x, this.arc(G, q.el, x)] }; });
    for (const r of this.runs(P.filter((q) => q.t <= D.now).map((q) => q.p))) dotted(g, r, rgba("#fff0cf", 0.5 * on), 1.5, []); for (const r of this.runs(P.filter((q) => q.t >= D.now).map((q) => q.p))) dotted(g, r, rgba("#fff0cf", 0.6 * on));
  },
  /* The nights before and after, as a ring around the giant moon: today on top, the next ones to the right */
  month(g, G, { x, y, r, giant }, a) {
    const { D } = this, { sky } = this.L, ring = r * 1.24; g.globalAlpha = giant * a;
    for (const m of D.moon.month) { if (Math.abs(m.off) > 14) continue; const q = (m.off * 12.19 - 90) * RAD, px = x + ring * Math.cos(q), py = y + ring * Math.sin(q), s = r * (m.off ? 0.047 : 0.064); g.globalAlpha = giant * a * (m.off < 0 ? 0.5 : 1); if (!m.off) { g.strokeStyle = "rgba(255,240,207,.9)"; g.lineWidth = 1.5; g.beginPath(); g.arc(px, py, s + 5, 0, TAU); g.stroke(); } moonDisc(g, px, py, s, { lit: m.lit, tilt: m.up ? 0 : 180, on: "#fbeac0", off: mix(sky[0], "#6670ad", 0.42) }); }
    g.globalAlpha = 1;
  },
  /* Its light on the land and on the water */
  shine(g, G, K, m) {
    if (!m || m.power < 0.03) return; const { w } = this, x = m.x, top = G.hill(x), c = m.color;
    g.save(); this.land(g, G); g.clip(); g.globalCompositeOperation = "screen"; g.save(); g.translate(x, top); g.scale(1, 0.42); glow(g, 0, 0, Math.max(w * 0.3, m.r * 2.4), c, 0.42 * m.power); g.restore(); g.restore();
    const q = g.createLinearGradient(x - w * 0.34, 0, x + w * 0.34, 0); q.addColorStop(0, rgba(c, 0)); q.addColorStop(0.5, rgba(c, 0.95 * m.power)); q.addColorStop(1, rgba(c, 0)); g.strokeStyle = q; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); for (const r of this.runs(Array.from({ length: N + 1 }, (_, i) => { const px = G.X((i / N) * 24); return [px, G.hill(px) + 0.5]; }))) r.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...p)); g.stroke();
  },
  /* A path of light on the lake, broken by the waves: thin and close together far away, longer and calmer near us */
  glitter(g, G, K, { x, r, color, power }) {
    if (K.rain < 0.05 || power < 0.03) return; const { t, D } = this, y0 = G.ground - G.month + 6, y1 = lerp(G.ground - 4, this.rail(G).y - (G.wide ? 40 : 28), this.E), rough = lerp(0.6, 1.5, clamp(D.wind.now / 40)); g.lineCap = "round";
    for (let i = 0, y = y0; y < y1 && i < 40; i++) {
      const v = (y - y0) / Math.max(60, G.ground - y0), half = r * lerp(0.42, 0.86, Math.sin(Math.min(1, v * 1.3) * Math.PI * 0.5)), beat = Math.sin(t * lerp(1.1, 1.9, hash(i)) * rough + i * 2.4), l = half * lerp(0.26, 0.92, hash(i + 11)) * (0.78 + 0.22 * beat), c = x + half * 0.16 * Math.sin(t * 0.7 * rough + i * 1.9);
      const calm = Math.min(...[-1, -0.4, 0.4, 1].map((q) => this.hush(c + l * q, y))); g.strokeStyle = rgba(color, power * K.rain * lerp(0.8, 0.34, clamp(v)) * calm * calm); g.lineWidth = lerp(1.6, 3.4, clamp(v)); g.beginPath(); g.moveTo(c - l, y); g.lineTo(c + l, y);
      for (const q of [-1, 1]) if (hash(i * 3 + q) > 0.42) { const at = c + q * (l + half * lerp(0.12, 0.34, hash(i + q * 7))), m = half * lerp(0.03, 0.14, hash(i * 5 + q)) * (0.8 + 0.2 * beat); g.moveTo(at - m, y); g.lineTo(at + m, y); } g.stroke(); y += lerp(5.5, 11, clamp(v));
    }
  },

  /* ---- Events ---- */
  /* Where the big thing of a takeover stands */
  hero(G) { const { w, h } = this, x = G.wide ? w * 0.655 : w * 0.5, r = G.wide ? Math.min(h * 0.225, w * 0.155, Math.max(60, (G.hill(x) - 30) / 1.96)) : Math.min(w * 0.3, h * 0.17); return { x, y: G.wide ? Math.min(h * 0.35, G.hill(x) - r * 0.96) : Math.min(h * 0.46, G.hill(x) - r * 0.9), r }; },
  /* Directions and heights in a takeover: the view turns to where it happens */
  view(G, az, el, span = 210) { const { w } = this, H = this.hero(G), y0 = G.high + 14; return [H.x + (wrap180(az - this.D.event.look.az) / span) * w, y0 - (y0 - (G.wide ? 46 : 250)) * clamp(el / 72, -0.2, 1.1) ** 0.85]; },
  events(g, G, K, V, T) {
    const { D, E, join } = this, e = D.event; if (!e) return; const draw = this[`sky_${e.id}`]; if (E > 0.02) draw.call(this, g, G, e.at(T), E * this.fade, T, true); if (join > 0.02) draw.call(this, g, G, e.at(e.id === "iss" ? T : D.now), join, e.id === "iss" ? T : D.now, false);
  },
  /* Light that an event throws on the whole land: [color, how much it covers] */
  mood(s) { const id = this.D.event.id; return id === "solar" ? ["#0c1233", 0.6 * s.dark, "#0a1030"] : id === "lunar" ? ["#32100f", 0.42 * s.dark, "#140a1c"] : null; },

  sky_lunar(g, G, s, a, T, full) {
    if (!full) return; const { x, y, r } = this.hero(G), e = this.D.event; g.save(); g.globalAlpha = a; glow(g, x, y, r * 2.5, mix("#fff0cf", "#e2602c", s.dark), lerp(0.4, 0.5, s.dark));
    /* Earth's shadow, bigger than the moon */
    g.strokeStyle = "rgba(255,214,180,.34)"; g.lineWidth = 1.5; g.setLineDash([2, 8]); g.lineCap = "round"; g.beginPath(); g.arc(x + s.sx * r, y + s.sy * r, s.U * r, 0, TAU); g.stroke(); g.setLineDash([]);
    shadowed(g, x, y, r, s); g.restore(); this.beam = { x, r, color: mix("#fff0cf", "#ff7a3c", s.dark), power: a * lerp(0.9, 0.75, s.dark) }; this.foot = () => this.row(g, G, a, T, (px, py, q, t) => shadowed(g, px, py, q, e.at(t)));
  },
  sky_solar(g, G, s, a, T, full) {
    const sun = (x, y, r, q, c) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x, y, r, c); disc(g, x + q.bx * r, y + q.by * r, q.k * r, "#0c1030"); g.restore(); };
    if (!full) { const r = this.sunR(G) * 1.25, y = G.S(this.D.sun.height, G.nx); g.globalAlpha = a; disc(g, G.nx, y, r * 1.02, mix(this.L.sky[0], "#0c1030", 0.6)); sun(G.nx, y, r, s, "#ffd96b"); g.globalAlpha = 1; return; }
    const { x, y, r } = this.hero(G), e = this.D.event; g.save(); g.globalAlpha = a; for (let i = 4; i; i--) disc(g, x, y, r * (1 + i * 0.17 + 0.012 * Math.sin(this.t * 1.1 + i)), rgba("#ffe2a0", 0.07 * (1 - 0.35 * s.dark))); glow(g, x, y, r * 2.9, "#ffcf7a", 0.5);
    disc(g, x, y, r * 1.012, "#0c1030"); sun(x, y, r, s, mix("#ffe27a", "#ffc24a", s.dark)); g.restore(); this.beam = { x, r: r * 0.8, color: "#ffd98a", power: a * 0.85 }; this.foot = () => this.row(g, G, a, T, (px, py, q, t) => { disc(g, px, py, q, "#0c1030"); sun(px, py, q, e.at(t), "#ffd96b"); });
  },
  sky_super(g, G, s, a, T, full) {
    if (!full) return; const H = this.hero(G), e = this.D.event, r = H.r * 1.3, up = ease(s.el / 24), x = H.x, y = lerp(G.hill(x) + r * 0.45, G.wide ? Math.max(H.y, r + 40) : H.y, up), warm = 1 - ease(s.el / 26); g.save(); g.globalAlpha = a; glow(g, x, y, r * 2.2, mix("#fff0cf", "#ff9a4d", warm), 0.55);
    bigMoon(g, x, y, r, { lit: 1, face: s.face, tint: mix("#ffffff", "#ffab5e", warm) }); g.strokeStyle = "rgba(40,30,60,.6)"; g.lineWidth = 2; g.setLineDash([2, 8]); g.lineCap = "round"; g.beginPath(); g.arc(x, y, r * e.small, 0, TAU); g.stroke(); g.setLineDash([]); g.restore(); this.beam = { x, r, color: mix("#fff0cf", "#ffa55c", warm), power: a * ease((s.el + 1) / 6) * 0.9 }; this.foot = () => this.line(g, G, a, T);
  },
  sky_shine(g, G, s, a, T, full) {
    if (!full) return; const H = this.hero(G), r = H.r * 1.12, x = H.x, y = G.wide ? Math.max(H.y, r + 36) : H.y, pulse = 0.5 + 0.08 * Math.sin(this.t * 0.7); g.save(); g.globalAlpha = a; glow(g, x, y, r * 2, "#bcd0ff", 0.3); bigMoon(g, x, y, r, { lit: Math.max(0.045, s.lit), tilt: s.tilt, face: s.face, off: mix(this.L.sky[0], "#6f86c8", 0.45), shine: pulse }); g.restore(); this.beam = { x, r: r * 0.7, color: "#ffe7bd", power: a * 0.5 }; this.foot = () => this.line(g, G, a, T);
  },
  sky_pair(g, G, s, a, T, full) {
    const e = this.D.event, tone = { venus: "#fff4cf", jupiter: "#ffdfb0", mars: "#ff8a5a", saturn: "#f1d38f" }, [p, q] = e.e.planets, at = (o) => (full ? this.view(G, o.az, o.el, 150) : this.duo(G, o)), A = at(s.a); g.save(); g.globalAlpha = a;
    if (!full) { spark(g, A[0] - 5, A[1] + 3, 3.4, tone[p], this.t); spark(g, A[0] + 6, A[1] - 3, 2.8, tone[q], this.t + 1); g.restore(); return; }
    /* The place in the sky, and a lens that shows it close up */
    const H = this.hero(G), r = H.r * 0.9, dx = wrap180(s.b.az - s.a.az) * Math.cos(s.a.el * RAD), dy = s.b.el - s.a.el, z = (r * 0.95) / Math.max(0.3, Math.hypot(dx, dy)), x = H.x, y = H.y - H.r * 0.08, sx = G.wide ? Math.min(this.w - 60, x + r * 1.62) : x + r * 1.12, spot = [sx, G.hill(sx) - (G.wide ? 78 : 40) * G.k], far = Math.hypot(spot[0] - x, spot[1] - y), mid = Math.atan2(spot[1] - y, spot[0] - x), open = Math.acos(clamp((r - 5) / far));
    g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = 1.5; for (const q of [-1, 1]) { const b = mid + q * open; g.beginPath(); g.moveTo(x + r * Math.cos(b), y + r * Math.sin(b)); g.lineTo(spot[0] + 11 * Math.cos(b), spot[1] + 11 * Math.sin(b)); g.stroke(); } g.beginPath(); g.arc(...spot, 11, 0, TAU); g.stroke(); disc(g, spot[0] - 2.6, spot[1] - 1.6, 2, "#ffffff"); disc(g, spot[0] + 2.8, spot[1] + 1.8, 1.7, "#ffffff");
    glow(g, x, y, r * 1.9, "#ffe3c4", 0.3); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); const c = g.createLinearGradient(0, y - r, 0, y + r); c.addColorStop(0, mix(this.L.sky[0], "#0d1436", 0.4)); c.addColorStop(1, mix(this.L.sky[1], "#2c2f6b", 0.45)); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2);
    const P = [x - (dx * z) / 2, y + (dy * z) / 2], Q = [x + (dx * z) / 2, y - (dy * z) / 2]; dotted(g, [P, Q], "rgba(255,255,255,.6)", 1.5, [1, 7]); spark(g, ...P, r * 0.05, tone[p], this.t); spark(g, ...Q, r * 0.04, tone[q], this.t + 1); g.restore();
    g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); this.lens = { P, Q, names: e.names, x, y, r }; g.restore(); this.beam = { x, r: r * 0.5, color: "#ffe9cf", power: a * 0.4 }; this.foot = () => this.line(g, G, a, T);
  },
  /* Their true place, or right beside the moon when it is giant and stands in the way */
  duo(G, o) { const { D, w, K, V } = this, x = along(o.az, D.south) * w, p = [x, G.S(o.el, x)], m = K.moon > 0.02 && D.moon.height > -2 ? this.moonAt(G, K, V) : null; if (!m || m.giant < 0.01) return p; const a = p[0] - m.x, b = p[1] - m.y, d = Math.hypot(a, b) || 1, need = m.r * 1.11; return d >= need ? p : [m.x + a * lerp(1, need / d, m.giant), m.y + b * lerp(1, need / d, m.giant)]; },
  sky_meteor(g, G, s, a, T, full) {
    const { w, h, t } = this, H = this.hero(G), x = full ? H.x : w * 0.55, y = full ? h * (G.wide ? 0.2 : 0.36) : h * 0.12, n = full ? 26 : 13; g.save(); g.lineCap = "round";
    if (full) { g.strokeStyle = rgba("#ffffff", 0.1 * a); g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 20; i++) { const q = (i / 20) * TAU + 0.1, c = Math.cos(q), d = Math.sin(q); g.moveTo(x + c * 34, y + d * 34); g.lineTo(x + c * w, y + d * w); } g.stroke(); g.strokeStyle = rgba("#d9d2ff", 0.8 * a); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); }
    /* They all seem to come out of one point */
    for (let i = 0; i < n; i++) { const life = lerp(2.4, 6.5, hash(i + 70)), v = (t + i * 1.37) / life, c = Math.floor(v) * 17 + i * 5, q = ((v - Math.floor(v)) * life) / lerp(0.9, 1.7, hash(i + 31)); if (q > 1) continue; const turn = hash(c) * TAU, from = lerp(0.1, 0.34, hash(c + 1)) * w, long = lerp(0.1, 0.24, hash(c + 2)) * w, cs = Math.cos(turn), sn = Math.sin(turn), head = from + long * 1.6 * q, tail = Math.max(from * 0.9, head - long), X = x + cs * head, Y = y + sn * head, k = Math.sin(Math.min(1, q * 1.1) * Math.PI) * a * (full ? this.hush(X, Y) : 1);
      const f = g.createLinearGradient(x + cs * tail, y + sn * tail, X, Y); f.addColorStop(0, "rgba(180,190,255,0)"); f.addColorStop(0.7, rgba("#c9d2ff", 0.55 * k)); f.addColorStop(1, rgba("#ffffff", k)); g.strokeStyle = f; g.lineWidth = lerp(1.6, 3.4, hash(c + 3)) * (full ? 1 : 0.8); g.beginPath(); g.moveTo(x + cs * tail, y + sn * tail); g.lineTo(X, Y); g.stroke(); glow(g, X, Y, 16, "#e6e9ff", 0.8 * k); }
    g.restore(); if (full) this.foot = () => this.rate(g, G, a, T);
  },
  /* Curtains of light: drawn small and pulled up, which makes them soft and cheap */
  sky_aurora(g, G, s, a, T, full) {
    const { w, t } = this, W = 420, H = 230, c = (this.veil = this.veil || Object.assign(document.createElement("canvas"), { width: W, height: H })), f = c.getContext("2d"), tones = ["#43f59a", "#27d8b4", "#8f6bff", "#e05ad0"];
    if (!this.rays) this.rays = tones.map((q) => { const r = document.createElement("canvas"); r.width = 1; r.height = 100; const e = r.getContext("2d"), l = e.createLinearGradient(0, 0, 0, 100); l.addColorStop(0, rgba(q, 0)); l.addColorStop(0.55, rgba(q, 0.35)); l.addColorStop(0.9, rgba(q, 1)); l.addColorStop(1, rgba(q, 0)); e.fillStyle = l; e.fillRect(0, 0, 1, 100); return r; });
    f.clearRect(0, 0, W, H); f.globalCompositeOperation = "lighter"; const power = (s.power || 1) * (full ? 1.45 : 0.85);
    [[150, 0, 1, 0, 118], [120, 2.2, 0.75, 1, 100], [92, 4.1, 0.6, 2, 96], [70, 5.7, 0.4, 3, 74]].forEach(([y0, k, al, tone, tall]) => { for (let x = 0; x < W; x += 2) { const u = x * 0.0125 + k, fold = Math.sin(u + t * 0.09) + 0.5 * Math.sin(u * 2.6 - t * 0.13), y = y0 + 20 * fold, band = 0.5 + 0.5 * Math.sin(u * 0.9 + t * 0.06 + k), ray = 0.62 + 0.38 * Math.sin(x * 0.33 + t * 0.5 + 3 * fold) * Math.sin(x * 0.071 - t * 0.21), v = al * band * ray * power * 0.62; if (v < 0.02) continue; const l = tall * (0.7 + 0.4 * band + 0.25 * Math.sin(u * 3.1 + t * 0.22)); f.globalAlpha = Math.min(1, v); f.drawImage(this.rays[tone], x, y - l, 2.2, l * 1.08); } });
    f.globalAlpha = 1; f.globalCompositeOperation = "source-over"; const high = G.low * (full ? 1.02 : 0.85); g.save(); g.globalAlpha = a; g.globalCompositeOperation = "screen"; g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, w, high); g.restore(); this.beam = { x: w * 0.5, r: w * 0.46, color: "#4df0a6", power: a * (full ? 0.34 : 0.16) * power }; if (full) this.foot = () => this.scale(g, G, a);
  },
  sky_iss(g, G, s, a, T, full) {
    const e = this.D.event, { w } = this, at = (k) => { const p = e.way(k); return full ? this.view(G, p.az, p.el, 230) : this.pass(G, p); }, pts = Array.from({ length: 49 }, (_, i) => at(i / 48)), cut = (l) => { const out = [[]]; l.forEach((p, i) => { if (i && Math.abs(p[0] - l[i - 1][0]) > w / 2) out.push([]); out[out.length - 1].push(p); }); return out; }; g.save(); g.globalAlpha = a;
    for (const l of cut(pts)) dotted(g, l, "rgba(255,240,200,.7)", 2, [1, 8]); const n = Math.round(s.k * 48), trail = pts.slice(Math.max(0, n - 13), n), now = at(s.k); trail.push(now);
    for (const l of cut(trail)) l.forEach((p, i) => { if (!i) return; g.strokeStyle = rgba("#ffe9a8", 0.95 * (i / l.length) ** 1.6); g.lineWidth = lerp(1, full ? 5 : 3.5, i / l.length); g.lineCap = "round"; g.beginPath(); g.moveTo(...l[i - 1]); g.lineTo(...p); g.stroke(); });
    if (s.on) { glow(g, ...now, full ? 60 : 34, "#ffe9a8", 0.9); this.station(g, now[0], now[1], full ? 34 : 18, Math.atan2(now[1] - at(Math.max(0, s.k - 0.02))[1], now[0] - at(Math.max(0, s.k - 0.02))[0])); } g.restore(); if (full) this.foot = () => this.line(g, G, a, T);
  },
  /* Its way when it only joins in: the middle of the scene, so that it never hides behind the numbers */
  pass(G, { az, el }) { const { w } = this, y0 = G.high - 10; return [w * (G.wide ? 0.53 : 0.5) + (wrap180(az - this.D.event.look.az) / 230) * w * (G.wide ? 0.44 : 0.9), y0 - (y0 - (G.wide ? 60 : 280 * G.k)) * clamp(el / 72) ** 0.85]; },
  /* The station as a plain sign: a body and four pairs of wings */
  station(g, x, y, z, turn) { g.save(); g.translate(x, y); g.rotate(turn); const s = z / 20; g.fillStyle = "#ffffff"; g.fillRect(-4.5 * s, -1.6 * s, 9 * s, 3.2 * s); g.fillRect(-0.7 * s, -13 * s, 1.4 * s, 26 * s); g.fillStyle = "#ffd86b"; for (const q of [-1, 1]) for (const v of [7, 11.2]) { g.fillRect(-9 * s, q * v * s - 1.5 * s, 7.4 * s, 3 * s); g.fillRect(1.6 * s, q * v * s - 1.5 * s, 7.4 * s, 3 * s); } g.restore(); },

  /* ---- The time of an event, along the bottom ---- */
  rail(G) { const { w, h } = this; return { x0: G.pad, x1: w - G.pad, y: h - (G.wide ? 178 : 176) }; },
  row(g, G, a, T, draw) {
    const e = this.D.event, R = this.rail(G), n = G.wide ? 11 : 6, list = e.row(n), q = Math.min(G.wide ? 23 : 17, ((R.x1 - R.x0) / n) * 0.36); R.x0 += q; R.x1 -= q; const from = list[0], to = list[n - 1], x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)); g.save(); g.globalAlpha = a;
    const near = x(clamp(T, from, to)); list.forEach((t) => { const px = x(t), up = 1 + 0.34 * clamp(1 - Math.abs(px - near) / (q * 3)); draw(px, R.y, q * up, t); }); g.fillStyle = "#ffffff"; g.beginPath(); const y = R.y + q * 1.34 + 12; g.moveTo(near, y - 7); g.lineTo(near + 6, y + 3); g.lineTo(near - 6, y + 3); g.closePath(); g.fill(); g.restore(); this.span = { x, y: R.y + q * 1.34 + 18, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  line(g, G, a, T) {
    const e = this.D.event, R = this.rail(G), [from, to] = e.span || [e.marks[0][0], e.marks[e.marks.length - 1][0]], x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)), near = x(clamp(T, from, to)); g.save(); g.globalAlpha = a; g.lineCap = "round"; g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.moveTo(R.x0, R.y); g.lineTo(R.x1, R.y); g.stroke(); g.strokeStyle = e.color === "#5b73b3" ? "#dfe7ff" : e.color; g.beginPath(); g.moveTo(R.x0, R.y); g.lineTo(near, R.y); g.stroke();
    for (const [t] of e.marks) disc(g, x(t), R.y, 4.5, "#ffffff"); disc(g, near, R.y, 15, "rgba(255,255,255,.25)"); disc(g, near, R.y, 8.5, "#ffffff"); g.restore(); this.span = { x, y: R.y + 22, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  /* Meteors an hour through the night */
  rate(g, G, a, T) {
    const e = this.D.event, R = this.rail(G), H = e.hours, top = Math.max(...H.map((q) => q.rate)), [from, to] = e.span, high = G.wide ? 62 : 50, bar = ((R.x1 - R.x0) / H.length) * 0.56; R.x0 += bar / 2; R.x1 -= bar / 2; const x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)); g.save(); g.globalAlpha = a;
    for (const q of H) { const on = q.t >= e.start - 10 * MIN && q.t <= e.end + 10 * MIN, v = Math.max(3, (q.rate / top) * high); g.fillStyle = on ? "#c9c2ff" : "rgba(255,255,255,.34)"; g.beginPath(); pill(g, x(q.t) - bar / 2, R.y + 12 - v, bar, v, 2); g.fill(); } const near = x(clamp(T, from, to)); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(near, R.y + 17); g.lineTo(near + 6, R.y + 27); g.lineTo(near - 6, R.y + 27); g.closePath(); g.fill(); g.restore(); this.span = { x, y: R.y + 32, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  /* How strong the northern lights are, and what is needed here */
  scale(g, G, a) {
    const e = this.D.event, R = this.rail(G), n = 9, gap = 6, W = (R.x1 - R.x0 - gap * (n - 1)) / n; g.save(); g.globalAlpha = a;
    for (let i = 0; i < n; i++) { const part = clamp(e.kp - i), x = R.x0 + i * (W + gap); g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); pill(g, x, R.y - 5, W, 10, 5); g.fill(); if (part > 0) { g.fillStyle = i + 1 >= e.need ? "#43f59a" : "#2fae9a"; g.beginPath(); pill(g, x, R.y - 5, Math.max(10, W * part), 10, 5); g.fill(); } }
    g.restore(); this.span = { x: (v) => R.x0 + (v / 9) * (R.x1 - R.x0 + gap) - gap / 2, y: R.y + 14 };
  },
};

/* Ways to show the wind in the landscape. All of them read the same numbers: speed, gusts and where it comes from. */
const WindPart = {
  /* In the sky, behind the hills */
  wind(g, G, K, V, dt, blow, to) {
    const calm = 1 - 0.55 * this.E; if (V.lines > 0.02) this.lines(g, G, K.wind * V.lines * calm, dt, blow, to); if (V.stream > 0.02) this.stream(g, G, K.wind * V.stream * calm, dt, blow, to);
  },
  /* Lines: long strokes that run with the wind. Some of them curl up at the end. */
  lines(g, G, a, dt, k, to) {
    const { w } = this, n = Math.round(lerp(7, 34, k) * clamp(w / 1500, 0.45, 1.2)), way = Math.sign(to), low = lerp(G.high, G.low, 0.7), top = G.wide ? G.h * 0.05 : 60, speed = lerp(110, 1150, k) * Math.abs(to), PIECES = 6, groups = Array.from({ length: PIECES }, () => []);
    const born = (s, first) => { const i = (this.born = (this.born || 0) + 1); s.long = lerp(300, 640, hash(i * 1.3)) * lerp(0.75, 1.35, k) * (G.wide ? 1 : 0.55); s.x = lerp(-0.25, 1, hash(i * 2.1)) * w; s.y = lerp(top, low, hash(i * 3.7)); s.wave = hash(i * 5.1) * TAU; s.high = lerp(6, 20, hash(i * 7.9)); s.curl = hash(i * 9.7) < lerp(0.5, 0.2, k) ? lerp(13, 26, hash(i * 4.3)) * (G.wide ? 1 : 0.7) : 0; s.pace = lerp(0.75, 1.25, hash(i * 6.1)); s.age = first ? hash(i * 8.3) : 0; return s; };
    while (this.streams.length < n) this.streams.push(born({}, true)); this.streams.length = n;
    for (const s of this.streams) {
      s.age += (dt * speed * s.pace) / (s.long * 1.6); if (s.age >= 1) born(s);
      const head = s.age * 1.6, tail = Math.max(0, head - 0.6), tip = Math.min(1, head), turn = s.curl ? 0.62 : 1, gone = 1 - ease((tail - turn + 0.3) / 0.26);
      const at = (u) => { const run = Math.min(u, turn), x = s.x + run * s.long, y = s.y + s.high * Math.sin(s.wave + run * 5) - run * 10; if (u <= turn) return [x, y]; const q = (u - turn) / (1 - turn), b = Math.PI / 2 - q * TAU * 0.86, r = s.curl * (1 - 0.42 * q); return [x + r * Math.cos(b) * 1.15, y - s.curl + r * Math.sin(b)]; };
      if (tip - tail < 0.02 || gone < 0.05) continue; const steps = 5 * PIECES, P = Array.from({ length: steps + 1 }, (_, i) => { const [x, y] = at(lerp(tail, tip, i / steps)); return [way > 0 ? x : w - x, y]; });
      for (let i = 0; i < PIECES; i++) { const p = P.slice(i * 5, i * 5 + 6), show = Math.min(gone, this.hush(p[3][0], p[3][1])), m = Math.round((i + 1) * show) - 1; if (m >= 0) groups[m].push(p); }
    }
    this.brush(g, groups, a, lerp(1.6, 2.3, k), 0.72);
  },
  /* Moving air fades out behind words */
  hush(x, y) { let v = 1; for (const [a, b, c, d] of this.calmed || []) { const far = Math.max(a - x, x - c, b - y, y - d); if (far < 34) v = Math.min(v, Math.max(0.1, (far + 6) / 40)); } return v; },
  brush(g, groups, a, width, top) { g.lineJoin = "round"; g.lineWidth = width; const n = groups.length; groups.forEach((l, i) => { if (!l.length) return; g.lineCap = i === n - 1 ? "round" : "butt"; g.strokeStyle = rgba("#ffffff", a * lerp(0.05, top, ((i + 1) / n) ** 1.4)); g.beginPath(); for (const p of l) { g.moveTo(...p[0]); for (let j = 1; j < p.length; j++) g.lineTo(...p[j]); } g.stroke(); }); },

  /* Stream: hundreds of fine threads that flow over the hills, closer together and faster where it blows harder */
  stream(g, G, a, dt, k, to) {
    const { w, t } = this, n = Math.round(lerp(150, 760, k) * clamp(w / 1500, 0.4, 1.25)), way = Math.sign(to), speed = lerp(70, 980, k) * Math.abs(to), long = lerp(34, 250, k) * (G.wide ? 1 : 0.6), roof = -20, SEG = 5, span = w + long * 2, groups = Array.from({ length: SEG }, () => []); this.run = (this.run || 0) + dt * speed;
    /* A soft copy of the hills, so that the air does not follow every small bump */
    if (this._soft !== this._key) { this._soft = this._key; const M = 40, raw = Array.from({ length: M + 1 }, (_, i) => G.hill((i / M) * w)); this.ridge = raw.map((_, i) => { const l = raw.slice(Math.max(0, i - 3), i + 4); return Math.min(raw[i], l.reduce((q, b) => q + b, 0) / l.length); }); }
    const ridge = (x) => { const v = clamp(x / w) * 40, i = Math.min(39, Math.floor(v)); return lerp(this.ridge[i], this.ridge[i + 1], v - i); };
    for (let i = 0; i < n; i++) {
      const L = hash(i * 1.7) ** 1.35, pace = lerp(0.5, 1.05, L) * lerp(0.8, 1.2, hash(i * 2.9)), x = ((hash(i * 3.3) * span + this.run * pace) % span) - long, wave = hash(i * 4.1) * TAU, X0 = way > 0 ? x : w - x, gust = 0.62 + 0.38 * Math.sin(X0 * 0.006 * way - t * lerp(0.7, 2.6, k) + L * 2.4);
      const at = (px) => { const real = way > 0 ? px : w - px, base = ridge(real) - 7; return [real, lerp(base, roof, L) + (5 + 9 * L) * Math.sin(px * 0.0065 + wave + t * 0.35)]; }, l = long * lerp(0.6, 1.2, hash(i * 5.3)) * lerp(0.7, 1.15, gust);
      for (let s = 0; s < SEG; s++) { const p = [at(x - l * (1 - s / SEG)), at(x - l * (1 - (s + 0.5) / SEG)), at(x - l * (1 - (s + 1) / SEG))], m = Math.round((s + 1) * Math.min(lerp(0.5, 1, gust), this.hush(p[1][0], p[1][1]) * 1.05)) - 1; if (m >= 0) groups[m].push(p); }
    }
    this.brush(g, groups, a, lerp(1.1, 1.7, k), lerp(0.62, 0.8, k));
  },

  /* Trees: they stand on the ridge and bend like real ones, with grass and flying leaves */
  trees(g, G, a, dt, k, to) {
    if (a < 0.02) return; const { w, t, D } = this, { dark, gray } = this.L, way = Math.sign(to), force = clamp(D.wind.now / 75) ** 0.85 * Math.abs(to), wild = clamp(D.wind.blow / 85), tone = (c) => mix(mix(c, "#5d7482", gray * 0.3), "#0a1433", dark * 0.72), sway = (x, i) => force * (0.8 + 0.3 * Math.sin(t * 0.7 + x * 0.004 * way)) + (0.02 + wild * 0.085) * Math.sin(t * lerp(1.5, 4.4, wild) - x * 0.011 * way + i);
    g.save(); g.globalAlpha = a; g.lineCap = "round"; g.strokeStyle = tone("#5d9a6d"); g.lineWidth = G.wide ? 1.6 : 1.2; g.beginPath(); const step = G.wide ? 7 : 5;
    for (let x = 0; x < w; x += step) { const i = Math.round(x / step), px = x + hash(i) * step, l = lerp(7, 17, hash(i + 5)) * G.k, b = clamp(sway(px, 0) * 1.5, -0.3, 1.25), y = G.hill(px) + 2; g.moveTo(px, y); g.quadraticCurveTo(px, y - l * 0.6, px + way * l * Math.sin(b), y - l * Math.cos(b)); } g.stroke();
    for (const [i, q] of (this.woods || []).entries()) if (!q.away) this.tree(g, { ...q, y: G.hill(q.x) + 5 }, sway(q.x, i), way, tone, i); g.restore();
    /* Leaves in the air from a fresh breeze on */
    const n = Math.round(clamp((D.wind.blow - 18) / 60) * (G.wide ? 46 : 20)); this.fly = (this.fly || 0) + dt * lerp(90, 760, k) * Math.abs(to); g.save();
    for (let i = 0; i < n; i++) { const span = w + 120, px = ((hash(i * 1.9) * span + this.fly * lerp(0.7, 1.25, hash(i * 3.1))) % span) - 60, x = way > 0 ? px : w - px, y = G.hill(x) - lerp(4, 190, hash(i * 2.3) ** 1.5) * G.k + 16 * Math.sin(px * 0.013 + i * 2), turn = t * lerp(2, 6, hash(i)) + i; g.globalAlpha = a * 0.92 * this.hush(x, y); g.fillStyle = tone(["#e8a33d", "#c9d35a", "#d9682f", "#7fb56a"][i % 4]); g.beginPath(); g.ellipse(x, y, 5.4 * G.k, 2.5 * G.k * Math.abs(Math.cos(turn)) + 0.8, turn * 0.5, 0, TAU); g.fill(); } g.restore();
  },
  /* Each tree looks for a place that no word and nobody else has taken */
  plantWood(G, taken) { const { w } = this, free = (q) => { const y = G.hill(q.x) + 5, s = q.high * 0.42, b = [q.x - s, y - q.high * 1.08, q.x + s, y - 4]; return q.x > 10 && q.x < w - 10 && !taken.some((n) => b[0] < n[2] && b[2] > n[0] && b[1] < n[3] && b[3] > n[1]); }, out = []; for (const q of this.wood(G)) { const x = [0, -0.02, 0.02, -0.04, 0.04, -0.06, 0.06].map((v) => q.x + v * w).find((x) => free({ ...q, x }) && !out.some((o) => !o.away && Math.abs(o.x - x) < w * 0.036)); out.push(x === undefined ? { ...q, away: true } : { ...q, x }); } this.woods = out; },
  wood(G) { const { w } = this, at = G.wide ? [0.028, 0.086, 0.158, 0.262, 0.352, 0.452, 0.7, 0.785, 0.865, 0.955] : [0.06, 0.24, 0.44, 0.93]; return at.map((q, i) => { const x = q * w; return { x, y: G.hill(x) + 5, high: lerp(58, 112, hash(i * 2.7 + 1)) * G.k * (G.wide ? 1 : 0.8), kind: [0, 1, 0, 2, 0, 1, 0, 2, 1, 0][i] }; }); },
  tree(g, { x, y, high, kind }, bend, way, tone, i) {
    /* A point of the tree: v from the ground (0) to the top (1), s to the side */
    const B = clamp(bend, -0.25, 0.92), at = (v, s = 0) => { const b = B * v * 1.05, up = high * v; return [x + way * up * Math.sin(b) + s * Math.cos(b), y - up * Math.cos(b * 0.9) + way * s * Math.sin(b)]; }, green = [tone("#2f6b52"), tone("#4d8f62")], trunk = tone("#6b4a35");
    g.strokeStyle = trunk; g.lineWidth = high * 0.05; g.beginPath(); g.moveTo(...at(-0.05)); for (let v = 0.2; v <= 0.72; v += 0.13) g.lineTo(...at(v)); g.stroke();
    if (kind === 1) { /* A slim cypress */ for (const [c, z] of [[green[0], 1], [green[1], 0.55]]) { g.fillStyle = c; g.beginPath(); const L = [], R = []; for (let v = 0; v <= 1.001; v += 0.1) { const q = 0.14 + v * 0.9, s = high * 0.135 * z * Math.sin(Math.PI * v ** 0.72) ; L.push(at(q, -s - (z < 1 ? high * 0.03 : 0))); R.unshift(at(q, z < 1 ? s * 0.1 - high * 0.03 : s)); } curve(g, L); curve(g, R, true); g.closePath(); g.fill(); } return; }
    if (kind === 2) { /* A round crown */ for (const [c, l] of [[green[0], [[0.62, -0.2, 0.2], [0.6, 0.19, 0.19], [0.8, 0, 0.23], [0.56, 0, 0.22]]], [green[1], [[0.86, -0.06, 0.12], [0.68, -0.21, 0.1], [0.7, 0.15, 0.09]]]]) { g.fillStyle = c; for (const [v, s, r] of l) { const [px, py] = at(v, s * high); g.beginPath(); g.ellipse(px, py, r * high * (1 + 0.25 * Math.abs(B)), r * high * (1 - 0.14 * Math.abs(B)), way * B * 0.5, 0, TAU); g.fill(); } } return; }
    /* A pine with flat layers, like on Japanese prints */
    for (const [v, s, long] of [[0.42, 0.13, 0.4], [0.55, -0.15, 0.46], [0.7, 0.07, 0.44], [0.84, -0.03, 0.34], [0.97, 0.02, 0.2]]) { const [px, py] = at(v, s * high + way * B * high * 0.16), l = long * high * (1 + 0.2 * Math.abs(B)), b = high * 0.105, turn = way * B * 0.36; g.save(); g.translate(px, py); g.rotate(turn); g.fillStyle = green[0]; g.beginPath(); pill(g, -l / 2, -b / 2, l, b, b / 2); g.fill(); g.fillStyle = green[1]; g.beginPath(); pill(g, -l * 0.4, -b / 2, l * 0.62, b * 0.46, b * 0.23); g.fill(); g.restore(); }
  },

  /* The wind rose, small in the corner or big with the air running through it */
  rose(g, G, K, V, dt, blow) {
    const { D } = this, { x, y, r, big } = G.rose, a = K.wind * (1 - this.E); if (a < 0.02) return; g.save(); g.globalAlpha = a; disc(g, x, y, r, rgba("#0b1a38", lerp(0.45, 0.4, big)));
    if (big > 0.02 && D.wind.known) { /* Air in its true direction, north on top */
      const A = (D.wind.from + 90) * RAD, c = Math.cos(A), s = Math.sin(A), n = Math.round(lerp(26, 90, blow)), long = lerp(0.16, 0.8, blow) * r, SEG = 4, groups = Array.from({ length: SEG }, () => []); this.flow = (this.flow || 0) + dt * lerp(34, 420, blow); g.save(); g.beginPath(); g.arc(x, y, r - 1, 0, TAU); g.clip();
      for (let i = 0; i < n; i++) { const span = r * 2 + long, side = (hash(i * 1.3) * 2 - 1) * r, run = ((hash(i * 2.7) * span + this.flow * lerp(0.7, 1.25, hash(i * 3.9))) % span) - r, at = (u) => { const v = side + 6 * Math.sin(u * 0.022 + i); return [x + u * c - v * s, y + u * s + v * c]; }, l = long * lerp(0.6, 1.1, hash(i * 4.7)); for (let q = 0; q < SEG; q++) groups[q].push([at(run - l * (1 - q / SEG)), at(run - l * (1 - (q + 1) / SEG))]); }
      this.brush(g, groups, a * big, 1.6, 0.55); g.restore();
    }
    g.lineWidth = 1; for (const k of [0.62, 0.8]) { g.strokeStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.arc(x, y, r * k, 0, TAU); g.stroke(); }
    g.strokeStyle = "rgba(255,255,255,.62)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    for (let i = 0; i < 4; i++) { const q = (i * Math.PI) / 2, d = r - 7; g.strokeStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.moveTo(x + r * Math.cos(q), y + r * Math.sin(q)); g.lineTo(x + d * Math.cos(q), y + d * Math.sin(q)); g.stroke(); }
    if (D.wind.rose) petals(g, x, y, r * lerp(G.wide ? 0.44 : 0.54, G.wide ? 0.36 : 0.46, big), r * 0.9, D.wind.rose); if (big > 0.02) disc(g, x, y, r * 0.33, rgba("#0b1a38", 0.55 * big)); if (D.wind.known) pointer(g, x, y, r - (G.wide ? 3 : 2), D.wind.from, G.wide ? lerp(15, 19, big) * G.k : 10, "#ffffff"); g.restore();
  },
};

/* Ways to show what the temperature feels like. It always is a value of its own, never mixed up with the air temperature. */
const FeelsPart = {
  feels(g, G, K, V) {
    const a = K.feels; if (a < 0.02) return; if (V.layer > 0.02) this.layer(g, G, a * V.layer); if (V.globe > 0.02) this.ball(g, G, V.globe); if (V.person > 0.02) this.person(g, G, a * V.person); if (V.steps > 0.02) this.steps(g, G, a * V.steps);
    if (K.temp > 0.5 && V.globe * a < 0.5 && V.person * a < 0.5) { disc(g, G.nx, G.Y(this.D.temp.now), 9, rgba("#ffffff", 0.35)); disc(g, G.nx, G.Y(this.D.temp.now), 5, "#ffffff"); }
  },
  /* The black globe of the sensor, rolling over the hills */
  ball(g, G, a) {
    const { x, y, r } = G.globe, { D } = this, gain = clamp((D.feels.sun || 0) / 7, -0.3, 1), hot = heat(D.feels.now); if (r < 1) return; g.save(); g.globalAlpha = a;
    if (gain > 0.05) for (let i = 3; i; i--) disc(g, x, y, r + i * (3 + 5 * gain) * (1 + 0.1 * Math.sin(this.t * 1.2 - i)), rgba("#fff3c4", 0.1 + 0.13 * gain));
    disc(g, x, y, r, "#0c111a"); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x, y - r * 1.55, r * 1.12, rgba(gain > 0 ? hot : "#7f95c4", gain > 0 ? 0.35 + 0.6 * gain : 0.3)); g.restore(); g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore();
  },
  /* A second skin on the hills, for the whole day: above the ground when it felt warmer than the air, in the ground when it felt colder */
  layer(g, G, a) {
    const { D } = this, F = D.feels.list, A = D.temp.days[0], P = [], Q = []; for (let i = 0; i <= N; i++) { if (!known(F[i]) || D.midnight + i * D.step > D.now) break; const x = G.X((i / N) * 24); if (x > G.nx - 3) break; P.push([x, G.Y(F[i])]); Q.push([x, G.Y(A[i])]); } if (P.length < 3) return; P.push([G.nx, G.Y(D.feels.now)]); Q.push([G.nx, G.Y(D.temp.now)]);
    const soft = P.map((p, i) => { const l = P.slice(Math.max(0, i - 1), i + 2); return i === P.length - 1 ? p : [p[0], l.reduce((s, q) => s + q[1], 0) / l.length]; }), c = g.createLinearGradient(0, 0, G.nx, 0), e = g.createLinearGradient(0, 0, G.nx, 0), n = 14; for (let i = 0; i <= n; i++) { const t = F[Math.round((i / n) * (P.length - 2))]; c.addColorStop(i / n, rgba(heat(t), 0.62)); e.addColorStop(i / n, mix(heat(t), "#ffffff", 0.35)); }
    g.save(); g.globalAlpha = a; g.fillStyle = c; g.beginPath(); curve(g, soft); curve(g, [...Q].reverse(), true); g.closePath(); g.fill();
    /* A slow shimmer runs through it */
    g.save(); g.clip(); g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 1.5; for (let j = 0; j < 3; j++) { const v = ((this.t * 0.06 + j / 3) % 1); g.globalAlpha = a * Math.sin(v * Math.PI); g.beginPath(); soft.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], lerp(Q[i][1], p[1], v))); g.stroke(); } g.restore();
    g.strokeStyle = e; g.lineWidth = 3; g.lineJoin = g.lineCap = "round"; g.beginPath(); curve(g, soft); g.stroke(); const y0 = G.Y(D.temp.now), y1 = G.Y(D.feels.now); g.strokeStyle = "#ffffff"; g.lineWidth = 2; g.beginPath(); g.moveTo(G.nx, y0); g.lineTo(G.nx, y1); g.stroke(); disc(g, G.nx, y1, 11, mix(heat(D.feels.now), "#ffffff", 0.15)); g.lineWidth = 2.5; g.beginPath(); g.arc(G.nx, y1, 11, 0, TAU); g.stroke(); g.restore();
  },
  /* The sum: from the air to what it feels like, one step for each thing that adds or takes */
  stepsBox(G, side) { const S = this.stepsOf(G, side), y = S.list.flatMap((q) => [G.Y(q.from), G.Y(q.to)]); return [Math.min(G.nx, S.end), Math.min(...y, G.Y(S.to)) - 44, Math.max(G.nx, S.end) + (side > 0 ? 130 : 0) * G.k, Math.max(...y, G.Y(S.to)) + 40]; },
  stepsOf(G, dir) {
    const { D } = this, F = D.feels, name = (k) => this.W.of("temperature", `step_${k}`), list = (F.station ? [["station", F.now - D.temp.now, this.W.t("own_station"), "#b9c7ff"]] : [["sun", F.sun, name(F.sun > 0 ? "sun" : "sky"), "#ffd045"], ["wind", F.wind, name("wind"), "#bfeaf5"], ["damp", F.damp, name("humidity"), "#6fb9e8"]]).filter((q) => Math.abs(q[1]) >= 0.25), wide = (G.wide ? 46 : 28) * G.k, gap = (G.wide ? 10 : 15) * G.k, all = list.length * (wide + gap), side = dir || (this.plan || {}).side || 1; let v = D.temp.now;
    return { side, wide, end: G.nx + side * (all + gap), list: list.map(([id, by, name, color], i) => { const from = v; v += by; return { id, by, name, color, from, to: v, x: G.nx + side * (gap + i * (wide + gap) + wide / 2) }; }), to: D.feels.now };
  },
  steps(g, G, a) {
    const S = this.stepsOf(G); g.save(); g.globalAlpha = a; g.lineCap = "round"; let from = G.nx; g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1.5;
    for (const s of S.list) { const y0 = G.Y(s.from), y1 = G.Y(s.to), top = Math.min(y0, y1), high = Math.max(5, Math.abs(y1 - y0)); g.setLineDash([1, 5]); g.beginPath(); g.moveTo(from, y0); g.lineTo(s.x + (S.side * S.wide) / 2, y0); g.stroke(); g.setLineDash([]); g.fillStyle = s.color; g.beginPath(); pill(g, s.x - S.wide / 2, top, S.wide, high, Math.min(8 * G.k, high / 2)); g.fill(); from = s.x - (S.side * S.wide) / 2;
      if (high > 24 * G.k) { const cx = s.x, cy = top + high / 2, z = 7 * G.k; g.fillStyle = g.strokeStyle = "#14263a"; g.lineWidth = 2.4 * G.k; g.beginPath(); const up = s.by > 0 ? 1 : -1; g.moveTo(cx, cy + z * up); g.lineTo(cx, cy - z * up); g.moveTo(cx - z * 0.75, cy - z * 0.25 * up); g.lineTo(cx, cy - z * up); g.lineTo(cx + z * 0.75, cy - z * 0.25 * up); g.stroke(); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1.5; } }
    const y = G.Y(S.to); g.setLineDash([1, 5]); g.beginPath(); g.moveTo(from, y); g.lineTo(S.end + S.side * 6, y); g.stroke(); g.restore();
  },
  /* Somebody dressed for it: fewer clothes when it feels hot, coat, hat and scarf when it feels cold */
  dress() { const f = this.D.feels.now; return f >= 27 ? "hot" : f >= 19 ? "warm" : f >= 11 ? "mild" : f >= 4 ? "cool" : "cold"; },
  person(g, G, a) {
    const { D, t } = this, kind = this.dress(), H = G.person.high, x0 = G.person.x, y0 = G.person.y, rain = D.rain.now > 0.1, blow = clamp(D.wind.now / 45), way = -Math.sin(D.wind.from * RAD) < 0 ? -1 : 1, u = H / 100, { dark } = this.L, tone = (c) => mix(c, "#141d45", dark * 0.34), skin = tone("#d99a72"), hair = tone("#3a2a26"), top = tone({ hot: "#ffffff", warm: "#ffffff", mild: "#e9c46a", cool: "#e0633a", cold: "#d8432f" }[kind]), legs = tone({ hot: "#2f6f9f", warm: "#2f6f9f", mild: "#31507c", cool: "#2b3f66", cold: "#26345a" }[kind]), accent = tone("#ffd045");
    const lean = way * blow * 0.09, breath = Math.sin(t * 1.4) * 0.6; g.save(); g.globalAlpha = a; g.translate(x0, y0); g.rotate(lean); g.scale(u, u); g.lineCap = g.lineJoin = "round"; const limb = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); }, short = kind === "hot" || kind === "warm";
    g.fillStyle = "rgba(10,20,45,.22)"; g.beginPath(); g.ellipse(0, 0, 17, 3, 0, 0, TAU); g.fill();
    /* Legs and shoes */
    for (const s of [-1, 1]) { limb(short ? skin : legs, 6.4, s * 4.6, -42, s * 5.4, -4); if (short) limb(legs, 9.2, s * 4.4, -45, s * 5, -31); g.fillStyle = tone(kind === "cold" ? "#7a4a2f" : "#f4f1ea"); g.beginPath(); pill(g, s * 5.4 - (s > 0 ? 3.4 : 6.2), -5.5, 9.6, 5.6, 2.4); g.fill(); }
    /* Arm behind, body, coat */
    const up = rain && D.wind.now < 45, hands = kind === "cold" ? tone("#ffd045") : skin; if (!up) { limb(short ? skin : top, short ? 5 : 7.4, 9.4, -73, 13.4, -58, 11.6, -45); disc(g, 11.6, -44, 3, hands); } limb(short ? skin : top, short ? 5 : 7.4, -9.4, -73, -13.4, -58, -11.6, -45); disc(g, -11.6, -44, 3, hands);
    g.fillStyle = top; g.beginPath(); const low = kind === "cold" ? -27 : -40, flare = kind === "cold" ? 14 : 10.4; g.moveTo(-10, -77); g.quadraticCurveTo(0, -81, 10, -77); g.lineTo(flare + way * blow * (kind === "cold" ? 5 : 1.5), low); g.quadraticCurveTo(0, low + 3, -flare + way * blow * (kind === "cold" ? 5 : 1.5), low); g.closePath(); g.fill(); if (short) { limb(top, 8, -9, -74, -12, -66); limb(top, 8, 9, -74, 12, -66); } if (kind === "cool" || kind === "cold") limb(tone("#ffffff"), 1.4, 0, -76, 0, low + 2);
    if (up) { limb(short ? skin : top, short ? 5 : 7.4, 9, -73, 15, -66, 13, -79); disc(g, 13, -80, 3, hands); }
    /* Head */
    limb(skin, 6, 0, -80, 0, -84); disc(g, 0, -91 + breath * 0.2, 8.6, skin);
    if (kind === "cold") { g.fillStyle = accent; g.beginPath(); g.arc(0, -92.5, 9.3, Math.PI, 0); g.closePath(); g.fill(); g.beginPath(); pill(g, -10, -94.5, 20, 4.4, 2.2); g.fill(); disc(g, 0, -103, 3, tone("#ffffff")); }
    else if (kind === "hot") { g.fillStyle = tone("#f3d9a0"); g.beginPath(); g.ellipse(0, -95, 16, 3.4, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -96, 8.4, Math.PI, 0); g.closePath(); g.fill(); limb(tone("#e0633a"), 2, -8, -97.4, 8, -97.4); }
    else { g.fillStyle = hair; g.beginPath(); g.arc(0, -92.4, 9.2, Math.PI * 0.98, Math.PI * 0.02); g.quadraticCurveTo(4, -95.5, -2, -95); g.quadraticCurveTo(-7, -94, -8.8, -89); g.closePath(); g.fill(); for (let i = 0; i < 3; i++) limb(hair, 2.6, way * 5, -97 + i * 3, way * (9 + 9 * blow), -97 + i * 3.4 + Math.sin(t * 7 + i) * 2 * blow); }
    /* The scarf flies with the wind */
    if (kind === "cold" || kind === "cool") { const c = kind === "cold" ? accent : tone("#ffffff"); limb(c, 5.6, -7, -82, 7, -82); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(way * 5, -81); const l = 24, fall = 1 - blow; for (let i = 1; i <= 8; i++) { const v = i / 8; g.lineTo(way * (5 + l * v * lerp(0.15, 1, blow ** 0.6)), -81 + l * v * fall * 0.95 + Math.sin(t * lerp(2, 11, blow) - v * 5) * 3.6 * v * (0.25 + blow)); } g.stroke(); }
    if (kind === "cold") { const v = (t * 0.45) % 1; g.fillStyle = rgba("#ffffff", 0.5 * Math.sin(v * Math.PI)); for (const [i, r] of [[0, 2], [1, 3], [2, 2.4]]) { g.beginPath(); g.arc(way * (13 + v * 14 + i * 4.4), -88 - v * 6 - (i % 2) * 2.4, r * (0.7 + v), 0, TAU); g.fill(); } }
    if (up) { const b = way * blow * 0.3; g.translate(13, -80); g.rotate(-b * 0.5); limb(tone("#f4f1ea"), 2, 0, 8, 0, -38); const roof = kind === "cold" || kind === "cool" ? ["#ffd045", "#f2b632"] : ["#e4572e", "#c9441f"]; g.fillStyle = tone(roof[0]); g.beginPath(); g.arc(-6, -38, 31, Math.PI, 0); for (let i = 0; i < 4; i++) g.quadraticCurveTo(25 - 15.5 * i - 7.75, -45, 25 - 15.5 * (i + 1), -38); g.closePath(); g.fill(); g.fillStyle = tone(roof[1]); g.beginPath(); g.moveTo(-6, -69); g.quadraticCurveTo(-18, -58, -21.5, -40); g.quadraticCurveTo(-14, -44, -6, -39); g.closePath(); g.fill(); }
    g.restore();
  },
};

/*
 * Landscape: everything is one view out of the window. The day runs from left to right, midnight to midnight: the sun crosses the sky,
 * the hills are the temperature, the lake is the rain. The moon, the wind and what it feels like come in several looks (sky.js, wind.js,
 * feels.js), and an event in the sky can take over the whole scene. K: how much of each part is there (0 to 1), V: the same for each look.
 */
/* With fewer plants than this, others stand next to them on the ground */
const FEW = 5;
/* The moon as a small flat picture: how much of it is lit, and on which side. And the sun on the horizon. */
const moonSign = (lit, right) => { const r = n1(8.5 * Math.abs(1 - 2 * lit)); return `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff" opacity=".22"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17a${r} 8.5 0 0 ${lit < 0.5 ? 0 : 1} 0-17z" fill="#f3e4ba"${right ? "" : ' transform="matrix(-1 0 0 1 24 0)"'}/></svg>`; };
const DAYLIGHT = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path class="l" d="M3 18.5h18M12 4.5v2.6M4.6 8.4l1.9 1.9M19.4 8.4l-1.9 1.9"/><path d="M6.5 15.5a5.5 5.5 0 0 1 11 0z" fill="#ffd24a"/></svg>';
class Landscape {
  constructor(host, card) {
    host.innerHTML = `<canvas role="img"></canvas><svg class="garden" aria-hidden="true"></svg><div class="words"></div><div class="show" hidden></div><div class="tip" hidden></div>`;
    [this.canvas, this.svg, this.words, this.show, this.tip] = host.children; this.host = host; this.card = card; this.W = card.W; this.look = null; this.lookY = 0; this.held = false; const point = (e) => { const b = host.getBoundingClientRect(); this.look = (e.clientX - b.left) / this.z; this.lookY = (e.clientY - b.top) / this.z; };
    host.addEventListener("pointermove", point); host.addEventListener("pointerdown", point); host.addEventListener("pointerleave", () => { this.look = null; });
    this.air = new LIB.wind.Air(); this.z = 1; this.t = 0; this.streams = []; this.flash = { at: -9, x: 0.5, seed: 1 }; this.E = this.join = 0; this.fade = 1;
  }
  data(D) { const uid = D.event ? D.event.uid : ""; if (uid !== this.uid) { this.uid = uid; this.tape = null; } this.D = D; this._key = ""; this.span = null; this.lens = null; }
  /* The height that this look needs */
  need(w) { return w < 820 ? 760 : 600; }
  lay() {}
  size(w, h) { this.w = w; this.h = h; this._key = ""; this._tip = null; this.host.classList.toggle("narrow", w < 820); this.host.style.setProperty("--z", clamp(w / 390, 0.7, 1.2)); }

  geo(K, V) {
    const { w, h, D, E } = this, wide = w >= 820, pad = wide ? clamp(w * 0.035, 32, 64) : 18, k = wide ? clamp(Math.min(h / 840, w / 1040), 0.76, 1.3) : clamp(w / 390, 0.85, 1.25), room = wide ? 268 : 246, many = w < 600 && D.plants.length > 3 && K.plants > 0.35;
    /* Without a lake the hours stand in the soil, below the plants */
    const few = D.plants.length > 0 && D.plants.length < (w < 600 ? FEW - 1 : FEW), high = few && !wide ? Math.max(K.ahead, K.moon, K.sun) : 0, axis = (18 * k + 7 * high) * K.plants * (1 - K.rain), soil = K.plants * (wide ? 80 * k : 68 + 20 * high) + axis, R = D.rain, deep = wide ? clamp(h * 0.19, 96, 200) : many ? 140 : 112;
    /* Many plants on a phone fill the whole width: the rain has its words above them, so the lake is deeper */
    const month = lerp(deep * lerp(many ? 0.76 : 0.5, 1, Math.sqrt(clamp(R.deep / 60))), room, E) * K.rain, week = R.week > 0.05 ? month * lerp(0.42, 0.7, Math.sqrt(clamp(R.week / R.deep))) : 0, today = R.today > 0.05 ? month * lerp(0.2, 0.36, Math.sqrt(clamp(R.today / (R.week || R.deep)))) : 0;
    const shore = h - soil - month - (1 - K.rain) * lerp((1 - K.plants) * 40, room, E), tall = lerp(14, h * (wide ? lerp(0.3, 0.17, E) : lerp(0.2, 0.1, E)), K.temp); let lo = D.temp.lo, hi = Math.max(D.temp.hi, lo + 9);
    /* The scale grows when a look shows what it felt like in degrees */
    const F = D.feels, grow = (v, l) => { if (v > 0.01) { const a = Math.min(lo, ...l), b = Math.max(hi, ...l); lo = lerp(lo, a, v); hi = lerp(hi, b, v); } }, one = D.temp.now + (F.sun || 0); grow(K.feels * V.layer, F.list.filter(known)); grow(K.feels * V.steps, [one, one + (F.wind || 0), F.now]);
    const X = (hour) => (hour / 24) * w, Y = (t) => shore - tall * lerp(0.24, 1, (t - lo) / (hi - lo));
    /* The highest hill at each time: the sun rises and sets right there */
    const rough = Array.from({ length: N + 1 }, (_, i) => Math.min(Y(lo), ...[...D.temp.days.map((d) => d[i]), K.ahead > 0.5 ? D.ahead.list[i] : null].filter(known).map(Y))), edge = rough.map((_, i) => { const l = rough.slice(Math.max(0, i - 5), i + 6); return l.reduce((a, b) => a + b, 0) / l.length; });
    const ridge = rough.map((v, i) => Math.min(v, edge[i]) - 1), hill = (x) => { const v = clamp(x / w) * N, i = Math.min(N - 1, Math.floor(v)); return lerp(edge[i], edge[i + 1], v - i); }, r = K.feels * (wide ? clamp(Math.min(h * 0.056, w * 0.046), 36, 60) : 33), roof = wide ? h * 0.13 : 268 * k;
    const S = (el, x) => { const y = hill(x); return el <= 0 ? y - el * 9 : y - (y - roof) * Math.min(1, el / 60) ** 0.46; };
    /* The ground under somebody: today's hill, later the one of the forecast */
    const floor = (x) => { const v = clamp(x / w) * N, i = Math.min(N - 1, Math.floor(v)), l = x <= X(D.hour) ? D.temp.days[0] : K.ahead > 0.5 ? D.ahead.list : null; if (!l) return hill(x); const a = known(l[i]) ? l[i] : D.temp.now, b = known(l[i + 1]) ? l[i + 1] : D.temp.now; return Y(lerp(a, b, v - i)); };
    const nx = X(D.hour), top = Y(D.temp.now), globe = { x: clamp(nx, r + 10, w - r - 10), y: top - r * 0.94, r }, person = { x: clamp(nx - 14 * k, 46, w - 46), y: top + 4, high: wide ? clamp(Math.min(h * 0.17, w * 0.13), 104, 172) : 92 * k };
    const R0 = wide ? clamp(Math.min(h * 0.12, w * 0.09), 66, 132) : 46 * k, full = lerp(R0, wide ? clamp(Math.min(h * 0.205, w * 0.15), 112, 214) : 60 * k, V.rose), rose = { x: w - pad - full - (wide ? 12 : 8), y: pad + full + (wide ? 12 : 10), r: full * K.wind, full, big: V.rose };
    return { w, h, wide, many, few, pad, k, ridge, soil, axis, month, week, today, shore, tall, lo, hi, X, Y, S, hill, floor, low: Math.max(...edge), high: Math.min(...edge), nx, globe, person, rose, ground: h - soil };
  }

  /* Who stands where: the big wind rose, and the thing that shows what it feels like, keep out of the way of the sun, the moon and each other */
  arrange(G, K, V) {
    const { D, w, h, join } = this, { wide, k, nx } = G, [lw, lh] = this.lead || [wide ? 380 * k : 0, wide ? 410 * k : 0], m = this.moonAt(G, K, V), round = [], over = (box, [x, y, r]) => Math.max(0, r + 8 - Math.hypot(Math.max(box[0] - x, 0, x - box[2]), Math.max(box[1] - y, 0, y - box[3])));
    if (K.sun > 0.3 && D.sun.height > -2) round.push([nx, G.S(D.sun.height, nx), this.sunR(G) * 1.55]); if (K.moon > 0.3 && D.moon.height > -2 && (D.night || D.moon.lit > 0.03)) round.push([m.x, m.y, m.r * (D.night && V.giant > 0.5 ? 1.3 : 1.06)]);
    const outside = (b) => Math.max(0, G.pad - 6 - b[0]) + Math.max(0, b[2] - w + G.pad - 6), text = (b) => (b[0] < lw + 20 && b[1] < lh + 14 ? Math.min(lw + 20 - b[0], lh + 14 - b[1]) : 0), best = (list, cost) => list.reduce((a, q) => { const c = cost(q); return c < a.c ? { q, c } : a; }, { q: list[0], c: Infinity }).q;
    /* The rose first: right on top, or further to the middle when something is up there */
    const R = G.rose, room = (w - G.pad - 12 - (m.x + m.r * lerp(1, 1.3, m.giant)) - 16) / 2, size = wide && K.moon > 0.3 && m.giant > 0.5 && m.x < R.x ? clamp(room / R.full, 0.5, 1) : 1; this.shrink(G, size); const now = V.steps > 0.5 ? this.stepsBox(G, 1) : [nx - 60 * k, G.floor(nx) - 120 * k, nx + 60 * k, G.floor(nx)], bolts = K.bolts > 0.3 ? this.near(G) : [], cost = (x) => { const b = [x - R.full, R.y - R.full, x + R.full, R.y + R.full], c = [x, R.y, R.full]; return round.reduce((a, [px, py, r]) => a + Math.max(0, r + R.full + 26 - Math.hypot(px - x, py - R.y)), 0) * 2 + bolts.reduce((a, [px, py]) => a + Math.max(0, R.full + 24 - Math.hypot(px - x, py - R.y)), 0) * 0.3 + (K.feels > 0.3 ? over(now, c) : 0) * 1.5 + text(b) * 3 + (join > 0.3 ? Math.max(0, R.full + 160 - Math.hypot(w * 0.55 - x, h * 0.2 - R.y)) : 0) + (R.x - x) * 0.05; };
    const rose = wide && V.rose > 0.5 ? best([R.x, w * 0.66, w * 0.56, w * 0.475].filter((x) => x <= R.x), cost) : R.x, ring = K.wind > 0.3 ? [[rose, R.y, R.full]] : [], hits = (b) => [...round, ...ring].reduce((a, q) => a + over(b, q), 0) * 3 + outside(b) * 6 + text(b) * 3;
    const go = [0, -0.7, 0.7, -1.2, 1.2, -1.8, 1.8, -2.5, 2.5].map((q) => nx + q * (wide ? 100 : 62) * k), stand = (half, tall) => best(go, (x) => hits([x - half, G.floor(x) - tall, x + half, G.floor(x)]) + Math.abs(x - nx) * 0.12), r = G.globe.r, H = G.person.high, wet = D.rain.now > 0.1;
    return { size, rose, globe: stand(r + 4, r * 1.94), person: stand(H * (wet ? 0.36 : 0.24), H * (wet ? 1.52 : 1.08)), side: best([1, -1], (q) => hits(this.stepsBox(G, q)) + (q < 0 ? 4 : 0)) };
  }
  /* Everybody walks to the new place instead of jumping there */
  settle(G, soft) { const to = this.plan, at = (this.spot = this.spot || { ...to }); for (const k in to) at[k] = k === "side" || k === "size" ? to[k] : lerp(at[k], to[k], soft); this.stand(G, at); }
  shrink(G, by) { const R = G.rose, less = R.full * (1 - by); R.full -= less; R.r *= by; R.x += less; R.y -= less; }
  stand(G, { size, rose, globe, person }) { if (!G.done) this.shrink(G, size); G.rose.x = rose; G.globe.x = globe; G.globe.y = G.floor(globe) - G.globe.r * 0.94; G.person.x = person; G.person.y = G.floor(person) + 4; }

  /* What stays still is drawn once: the sky with the path of the sun, and the hills */
  still(G, K, high) {
    const { D, w, h } = this, layer = (i) => { const c = ((this.layers = this.layers || [])[i] ||= document.createElement("canvas")), g = fit(c, w, h); g.clearRect(0, 0, w, h); return [c, g]; }, dark = ease((-high - 1) / 8), gray = ease((D.cloud - 0.35) / 0.6);
    const sky = skyAt(high).map((c, i) => mix(c, dark > 0.5 ? "#141b33" : i ? "#a9b4c2" : "#4c5a70", gray * 0.62)), night = (c, k = 0.6) => mix(c, "#0b1230", dark * k);
    const [back, g] = layer(0), s = g.createLinearGradient(0, 0, 0, G.low); s.addColorStop(0, sky[0]); s.addColorStop(0.35, mix(sky[0], sky[1], 0.2)); s.addColorStop(1, sky[1]); g.fillStyle = s; g.fillRect(0, 0, w, h);
    const [front, f] = layer(1), [lines, l] = layer(2), base = G.shore + 3, haze = night(sky[1], 0.2), deep = night(mix("#1d5a6b", "#4b5c6d", gray * 0.6), 0.72), bare = night("#4d8a72");
    const points = (values) => values.map((v, i) => (known(v) ? [G.X((i / N) * 24), G.Y(v)] : null)).filter(Boolean);
    const slope = (P, far) => {
      if (P.length < 2) return null;
      const c = f.createLinearGradient(0, G.Y(D.temp.hi), 0, base); for (let i = 0; i <= 8; i++) { const v = i / 8, t = lerp(D.temp.hi, D.temp.lo, Math.min(1, v / 0.76)); c.addColorStop(v, mix(mix(mix(bare, night(heat(t)), K.temp), deep, ease(v * 0.94) * 0.86), haze, far)); }
      return { P, c };
    };
    /* The edges of the hills are drawn apart from them, so that they can make room for words */
    const fill = (q, a = 1) => { if (!q) return; l.globalCompositeOperation = "destination-out"; for (const c of [f, l]) { c.globalAlpha = a; c.fillStyle = q.c; c.beginPath(); c.moveTo(q.P[0][0], h); curve(c, q.P, true); c.lineTo(q.P[q.P.length - 1][0], h); c.closePath(); c.fill(); c.globalAlpha = 1; } l.globalCompositeOperation = "source-over"; }, calm = 1 - 0.7 * this.E;
    const crest = (q, a, dash = []) => { if (!q || K.temp < 0.05) return; dotted(l, q.P, rgba("#ffffff", a * K.temp * calm), 1.5, dash); };
    /* Land for the hours that nothing is known about */
    const low = G.Y(G.lo) + 1, [now, one, two] = D.temp.days, a = slope(points(two), 0.74), b = slope(points(one), 0.5); fill(slope([[0, low], [w, low]], 0.6)); fill(a); crest(a, 0.3); fill(b); crest(b, 0.5);
    /* Today grows with the day. What comes next is a forecast: you can see through it. */
    const end = [G.nx, G.Y(D.temp.now)], P = points(now).filter((p) => p[0] < end[0] - 2); if (!P.length) P.push([Math.min(0, end[0] - 3), end[1]]); P.push(end);
    if (K.ahead > 0.02) { const next = points(D.ahead.list).filter((p) => p[0] > end[0] + 2), q = next.length ? slope([end, ...next], 0) : null; fill(q, 0.5 * K.ahead); crest(q, 0.8 * K.ahead, [1, 7]); }
    const far = Math.min(170, w * 0.11); fill(slope([...P, ...Array.from({ length: 14 }, (_, i) => { const x = (i + 1) / 14; return [end[0] + far * x, lerp(end[1], h + 4, ease(x))]; })], 0)); crest(slope(P, 0), 0.95);
    return { back, front, lines, sky, dark, gray };
  }
  clear() { const l = this.L.lines.getContext("2d"); l.save(); l.globalCompositeOperation = "destination-out"; l.fillStyle = "rgba(0,0,0,.34)"; for (const [a, b, c, d] of this.calmed) for (let i = 0; i < 6; i++) { l.beginPath(); pill(l, a - 3 - i * 4, b - 1 - i * 3, c - a + 6 + i * 8, d - b + 2 + i * 6, 8 + i * 3); l.fill(); } l.restore(); }
  /* A line in the sky, cut where words stand */
  runs(P) { const out = [[]]; for (const p of P) { if (this.hush(...p) > 0.5) out[out.length - 1].push(p); else if (out[out.length - 1].length) out.push([]); } return out; }

  /* The time that a takeover shows. As long as an event has not begun it is a time lapse: it runs through the event and rests at the best moment.
     Once it is there, the picture shows what happens right now. A finger along the bottom moves the time by hand. */
  play(dt) {
    const e = this.D.event, s = this.span, now = this.D.trial ? this.D.now : this.card._now; this.fade = 1; this.held = false; this.free = false; if (!e) return this.D.now;
    if (s && s.when && this.E > 0.6 && this.look !== null && Math.abs(this.lookY - s.y + 30) < 54) { this.held = this.free = true; return clamp(s.when(this.look), e.from, e.to); }
    if (!this.D.trial && now >= e.begin) return clamp(now, e.from, e.to);
    const LONG = e.long || 24, REST = 5, best = clamp(e.best, e.from, e.to), a = (LONG * (best - e.from)) / (e.to - e.from), p = this.tape ?? a; this.free = this.D.trial; if (!dt) return best;
    this.tape = (p + dt) % (LONG + REST); this.fade = clamp(Math.min(p, LONG + REST - p) / 0.5, 0, 1); return p < a ? lerp(e.from, best, p / a) : p < a + REST ? best : lerp(best, e.to, (p - a - REST) / Math.max(0.01, LONG - a));
  }

  frame(dt, K0, V) {
    const { D, w, h } = this, e = D.event; this.t += dt; const t = this.t; this.E = e ? ease(V.full) * ease(K0.sky) * K0.moon : 0; this.join = e ? V.join * K0.sky * K0.moon : 0; const E = this.E, q = 1 - E, K = { ...K0, plants: K0.plants * q, ahead: K0.ahead * q, feels: K0.feels * q, sun: K0.sun * q, bolts: K0.bolts * q };
    this.K = K; this.V = V; const T = this.play(dt), high = E > 0.01 ? Math.round(lerp(D.sun.height, D.sunAt(T), E) * 2) / 2 : D.sun.height, G = this.geo(K, V), g = fit(this.canvas, w, h), key = [DPR, high, Math.round(E * 200), Math.round(this.join * 50), ...Object.values(PARTS).map((k) => Math.round(K[k] * 200)), ...Object.values(V).map((v) => Math.round(v * 100))].join();
    if (key !== this._key) { this._key = key; this.own = K.moon * (V.big + V.giant); this.L = this.still(G, K, high); this.plan = this.arrange(G, K, V); G.done = true; this.stand(G, this.plan); const near = (words) => (K.bolts > 0.02 ? this.place(G, K, V, words) : []); this.strikes = near([]); this.write(G, K, V, K0); this.strikes = near(this.calmed); this.clear(); }
    this.settle(G, dt ? 1 - Math.exp(-dt * 6) : 1);
    const { back, front, lines, sky, dark, gray } = this.L; this.G = G; const blow = this.air.beat(dt, D.wind.now / 3.6, D.wind.blow / 3.6), side = -Math.sin(D.wind.from * RAD), to = (side < 0 ? -1 : 1) * Math.max(0.45, Math.abs(side)), draw = (c) => g.drawImage(c, 0, 0, w, h);
    const full = e && e.id === "meteor" ? 1.2 * E : 0, s = E > 0.02 ? e.at(T) : this.join > 0.02 ? e.at(D.now) : null, mood = s && this.mood(s), shade = mood ? mood[1] * Math.max(E, this.join * 0.55) : 0, out = s && e.id === "lunar" ? s.dark * Math.max(E, this.join) : 0;
    draw(back); stars(g, w, G.low, dark * (1 - gray * 0.8), t, Math.round((G.wide ? 130 : 60) * (1 + 1.3 * out + full))); if (shade > 0.01) { g.fillStyle = rgba(mood[0], shade); g.fillRect(0, 0, w, h); }
    this.sunPath(g, G, K); const m = this.moon(g, G, K, V); if (K.sun > 0.02 && D.sun.height > -4 && !(e && e.id === "solar" && this.join > 0.5)) this.sun(g, G, K);
    this.clouds(g, G, to); if (K.wind > 0.02) this.wind(g, G, K, V, dt, blow, to);
    this.beam = null; this.foot = null; if (e) this.events(g, G, K, V, T); if (K.bolts > 0.02 && this.strikes.length) this.storm(g, G, K);
    draw(front); draw(lines); if (K.wind * V.trees > 0.02) this.trees(g, G, K.wind * V.trees, dt, blow, to);
    this.feels(g, G, K, V); this.lake(g, G, K); if (K.plants > 0.01) this.soil(g, G); if (shade > 0.01) { this.land(g, G); g.fillStyle = rgba(mood[2], shade); g.fill(); }
    const light = this.beam || m; if (light) { this.shine(g, G, K, light); this.glitter(g, G, K, light); }
    if (K.rain > 0.3 && D.rain.now) this.drops(g, G, K, side); if (K.wind > 0.02) this.rose(g, G, K, V, dt, blow); if (this.foot) this.foot(); this.title(T, s, K0); this.read(g, G, K);
  }
  /* Its way through the day: behind us solid, ahead dotted */
  sunPath(g, G, K) {
    const { D } = this, { dark } = this.L, a = 0.4 * K.sun * (1 - dark * this.own) * (1 - 0.5 * dark); if (a < 0.01) return; const P = D.sun.path.map((v, i) => { const x = G.X((i / N) * 24); return [x, G.S(v, x)]; }), i = Math.round((D.hour / 24) * N);
    for (const r of this.runs(P.slice(0, i + 1))) dotted(g, r, rgba("#ffffff", a), 1.5, []); for (const r of this.runs(P.slice(i))) dotted(g, r, rgba("#ffffff", a));
  }
  sun(g, G, K) { const { D, t } = this, { sky, gray } = this.L, y = G.S(D.sun.height, G.nx), r = this.sunR(G) * K.sun, warm = mix("#ffe27a", "#ff9a4d", ease((12 - D.sun.height) / 12)); for (let i = 3; i; i--) disc(g, G.nx, y, r * (1 + i * (0.5 + 0.03 * Math.sin(t * 1.3 + i))), rgba("#fff6d0", 0.11 * (1 - gray * 0.6))); disc(g, G.nx, y, r, mix(warm, sky[1], gray * 0.55)); }
  /* The land as a shape, from the highest hills down */
  land(g, G) { const { w, h } = this; g.beginPath(); g.moveTo(0, h); G.ridge.forEach((y, i) => g.lineTo((i / N) * w, y)); g.lineTo(w, h); g.closePath(); }
  /* Under the finger: the time and its temperature */
  read(g, G, K) {
    const { D, W, w } = this, i = this.look === null || this.E > 0.4 ? null : clamp(Math.round((this.look / w) * N), 0, N - 1), later = i !== null && D.midnight + i * D.step > D.now, v = i === null || K.temp < 0.5 ? null : later ? (K.ahead > 0.5 ? D.ahead.list[i] : null) : D.temp.days[0][i], say = known(v) ? i : null;
    if (say !== null) { const x = G.X((i / N) * 24), y = G.Y(v); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, G.shore); g.stroke(); disc(g, x, y, 8, "rgba(255,255,255,.4)"); disc(g, x, y, 4.5, "#ffffff"); const half = 84; this.tip.style.transform = `translate(${Math.round(clamp(x, half, w - half))}px,${Math.round(y - 20)}px) translate(-50%,-100%)`; }
    const id = say === null ? null : `${say}${K.feels > 0.5}${D.now}`; if (id === this._tip) return; this._tip = id; this.tip.hidden = say === null; if (say === null) return; const old = D.temp.days[1][i], f = D.feels.list[i];
    this.tip.innerHTML = `${W.t("tip_at", { temperature: `<b>${W.deg(v)}</b>`, time: D.clock(D.midnight + i * D.step) })}<span>${later ? W.t("tip_forecast") : [K.feels > 0.5 && known(f) && W.t("tip_felt", { temperature: W.deg(f) }), known(old) && W.t("tip_yesterday", { temperature: W.deg(old) })].filter(Boolean).join("<br>")}</span>`;
  }
  sunR(G) { return (G.wide ? 40 : 24) * G.k; }

  /* Flat bands with round ends, like the mist on Japanese prints */
  clouds(g, G, to) {
    const { D, w } = this, n = Math.round(D.cloud * (G.wide ? 11 : 7)), { sky, dark, gray } = this.L, top = G.wide ? G.h * 0.08 : 262 * G.k, low = G.high + 20, color = mix(mix("#ffffff", "#74818f", gray * 0.7), sky[0], dark * 0.72), calm = 1 - 0.35 * this.E;
    for (let i = 0; i < n; i++) {
      const u = (G.wide ? 1 : 0.62) * lerp(0.75, 1.25, hash(i + 3)) * G.k, span = w + 700 * u, x = ((((hash(i * 3 + 1) * span + this.t * to * (3 + D.wind.now * 0.25) * lerp(0.6, 1.2, hash(i + 9))) % span) + span) % span) - 350 * u, y = lerp(top, low, (i + 0.5) / n + 0.05 * Math.sin(i * 7)), bar = 24 * u;
      g.fillStyle = rgba(color, calm * lerp(0.42, 0.72, gray) * lerp(0.6, 1, hash(i + 21))); g.beginPath();
      for (const [a, b, len] of [[-150, 0, 300], [-70, -1, 210], [-196, 1, 230], [20, 1, 150]].slice(0, 2 + Math.round(hash(i + 5) * 2))) pill(g, x + a * u, y + b * bar * 0.92, len * u, bar, bar / 2);
      g.fill();
    }
  }
  /* The strikes of the last hour: near ones are tall, far ones small on the horizon */
  near(G) { const all = this.D.bolts.near, last = all.filter((_, i) => (all.length - 1 - i) % Math.ceil(all.length / 7) === 0); return last.map((s, i) => { const x = lerp(0.04, 0.96, (i + 0.5 + 0.7 * (hash(s.t / 1e5) - 0.5)) / last.length) * this.w; return [x, G.hill(x) - lerp(4, 30, hash(i + 4)) * G.k, lerp(26, G.wide ? 150 : 88, clamp(1 - s.km / 26) ** 1.6) * G.k]; }); }
  /* A strike steps aside when somebody else stands there already */
  place(G, K, V, words) {
    const { D, w } = this, P = G.person, wet = D.rain.now > 0.1, m = this.moonAt(G, K, V), busy = [...words], ring = (on, x, y, r) => { if (on) busy.push([x - r, y - r, x + r, y + r]); };
    ring(K.sun > 0.3 && D.sun.height > -2, G.nx, G.S(D.sun.height, G.nx), this.sunR(G) * 1.1); ring(K.moon > 0.3 && D.moon.height > -2 && (D.night || D.moon.lit > 0.03), m.x, m.y, m.r); ring(K.wind > 0.3, G.rose.x, G.rose.y, G.rose.full); ring(K.feels * V.globe > 0.3, G.globe.x, G.globe.y, G.globe.r); if (K.feels * V.person > 0.3) busy.push([P.x - P.high * (wet ? 0.4 : 0.26), P.y - P.high * (wet ? 1.5 : 1.08), P.x + P.high * (wet ? 0.4 : 0.26), P.y]);
    return this.near(G).map(([x, y, s]) => { for (const d of [0, -30, 30, -60, 60, -95, 95, -135, 135, -180, 180]) { const X = x + d * G.k, Y = y + G.hill(X) - G.hill(x), b = [X - s * 0.24, Y - s, X + s * 0.48, Y]; if (b[0] < 6 || b[2] > w - 6 || busy.some((n) => b[0] < n[2] + 6 && b[2] > n[0] - 6 && b[1] < n[3] + 4 && b[3] > n[1] - 4)) continue; busy.push(b); return [X, Y, s]; } return null; }).filter(Boolean);
  }
  storm(g, G, K) {
    const { w } = this, F = this.flash, last = this.strikes, age = this.t - F.at;
    if (this.D.bolts.active && age > 1.4 + 2.4 * hash(F.seed)) { F.at = this.t; F.seed++; F.x = lerp(0.3, 0.8, hash(F.seed * 1.7)); }
    last.forEach((q, i) => bolt(g, ...q, rgba("#ffd045", K.bolts * lerp(0.45, 1, (i + 1) / last.length))));
    const on = age < 0.42 ? (age < 0.07 || (age > 0.13 && age < 0.22) ? 1 : 0.45 * (1 - age / 0.42)) : 0; if (!on) return;
    g.fillStyle = rgba("#e2dcff", 0.2 * on * K.bolts); g.fillRect(0, 0, w, G.h); g.strokeStyle = rgba("#ffffff", on * K.bolts); g.lineJoin = "round"; g.lineWidth = 3.2 * G.k; g.beginPath(); let x = F.x * w, y = 0; const down = G.hill(x) + 20; g.moveTo(x, y);
    for (let i = 0; y < down; i++) { x += (hash(F.seed * 9 + i) - 0.5) * 92 * G.k; y += lerp(26, 62, hash(F.seed * 5 + i)) * G.k; g.lineTo(x, Math.min(y, down)); } g.stroke();
  }
  lake(g, G, K) {
    if (K.rain < 0.01) return;
    const { w, D } = this, { dark, gray } = this.L, tones = ["#3b93ae", "#1f718f", "#12516e"].map((c, i) => mix(mix(c, "#5d7482", gray * 0.25), "#091634", dark * [0.62, 0.6, 0.55][i])), wind = clamp(D.wind.now / 50);
    [G.month, G.week, G.today].forEach((high, i) => {
      if (high < 1) return; const y = G.ground - high, a = lerp(1.4, 5.5, wind) * (1 - i * 0.12), l = lerp(170, 250, hash(i)); g.fillStyle = tones[i]; g.beginPath(); g.moveTo(0, G.ground + 5);
      for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y + a * Math.sin((x / l) * TAU + this.t * lerp(0.5, 1.6, wind) * (i % 2 ? -1 : 1) + i * 2) + a * 0.5 * Math.sin((x / l) * 2.7 * TAU - this.t * 0.8)); g.lineTo(w, G.ground + 5); g.closePath(); g.fill();
    });
  }
  drops(g, G, K, side) {
    const { w, D } = this, n = Math.round(clamp(Math.sqrt(D.rain.now) * w * 0.085, 40, 520)), lean = side * clamp(D.wind.now / 55, 0, 0.8), y1 = G.ground - G.month * 0.5; g.strokeStyle = rgba("#e2f2ff", 0.6 * K.rain); g.lineWidth = 1.6; g.lineCap = "round"; g.beginPath();
    for (let i = 0; i < n; i++) { const v = lerp(520, 860, hash(i)), long = lerp(9, 26, hash(i + 7)), y = ((hash(i + 40) * (y1 + 60) + this.t * v) % (y1 + 60)) - 30, x = ((((hash(i + 90) * w * 1.4 + y * lean) % (w * 1.4)) + w * 1.4) % (w * 1.4)) - w * 0.2; g.moveTo(x, y); g.lineTo(x - long * lean, y - long); } g.stroke();
    for (let i = 0; i < Math.min(26, n / 5); i++) { const age = (this.t * 0.9 + hash(i + 3)) % 1, seed = Math.floor(this.t * 0.9 + hash(i + 3)) * 13 + i, x = hash(seed) * w, y = lerp(G.ground - G.month + 9, G.ground - 8, hash(seed + 1)); g.strokeStyle = rgba("#ffffff", 0.5 * (1 - age) * K.rain); g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, 3 + 15 * age, 1 + 4 * age, 0, 0, TAU); g.stroke(); }
  }
  soil(g, G) {
    const { w, h, D } = this, { dark } = this.L, wet = D.plants.reduce((a, p) => a + p.wet, 0) / D.plants.length / 100, top = mix(mix("#a9794f", "#7a4d30", wet), "#141330", dark * 0.5), low = mix(mix("#6d462c", "#43291c", wet), "#0d0d22", dark * 0.5);
    const edge = (y) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 16; x += 16) g.lineTo(x, y + this.bump(x)); g.lineTo(w, h); g.closePath(); g.fill(); };
    g.fillStyle = top; edge(G.ground); g.fillStyle = low; edge(G.ground + 14 * G.k);
  }
  bump(x) { return 3 * Math.sin((x / this.w) * 11 + 0.6) + 1.4 * Math.sin((x / this.w) * 31); }

  /* The words of a takeover: what happens, until when, where to look. Below them the weather in one line. */
  title(T, s, K) {
    const { D, W, E, span } = this, e = D.event, box = this.show; if (E < 0.02) { if (!box.hidden) box.hidden = true; return; }
    const wide = this.G.wide, head = this.card._config.show_header, now = W.brief(D, K, wide), at = e.live || !this.free ? (head ? D.time : "") : `${D.dayOf(T)}, ${D.clock(T)}`, say = (this.free ? s : e.at(D.now)).line;
    const html = `<div class="head"><p>${D.place && head ? `${D.place}, ` : ""}<span class="at"></span></p><h2>${e.name}</h2><p class="say"></p>${[...e.facts, wide && e.note, e.veil].filter(Boolean).map((q) => `<p>${q}</p>`).join("")}</div><div class="ticks"></div><div class="names"></div><div class="now">${now.map(([a, b, id]) => `<div${tap(id)}><b>${b}</b><span>${a}</span></div>`).join("")}</div>`;
    if (box._html !== html) { put(box, html); this.at = box.querySelector(".at"); this.say = box.querySelector(".head .say"); this.ticks = box.querySelector(".ticks"); this.names = box.querySelector(".names"); }
    if (box.hidden) box.hidden = false; box.style.opacity = ease((E - 0.35) / 0.65); put(this.at, at); put(this.say, say); if (!span) return;
    const list = e.id === "aurora" ? [[0, W.t("calm"), ""], [e.need - 0.5, W.of("lunar", "label_needed"), ""], [9, W.t("storm"), ""]] : e.marks.map(([t, n]) => [t, n, D.clock(t)]), ticks = list.map(([t, n, c]) => `<div style="left:${Math.round(span.x(t))}px;top:${Math.round(span.y)}px">${n}${c ? `<b>${c}</b>` : ""}</div>`).join("");
    if (this.ticks._html !== ticks) { put(this.ticks, ticks); let end = -99; for (const n of this.ticks.children) { const half = n.offsetWidth / 2, x = clamp(parseFloat(n.style.left), half + this.G.pad, this.w - half - this.G.pad); n.style.left = `${x}px`; n.style.visibility = x - half < end + 8 ? "hidden" : ""; if (!n.style.visibility) end = x + half; } }
    if (this.lens && e.id === "pair") { const l = this.lens; put(this.names, l.names.map((n) => `<span>${n}</span>`).join("")); [l.P, l.Q].forEach(([x, y], i) => { this.names.children[i].style.transform = `translate(${Math.round(x)}px,${Math.round(y + l.r * 0.2)}px) translate(-50%,0)`; }); }
  }

  /* Words are real text. Each one knows a few places and takes the first that is free; when none is, it stays away. */
  write(G, K, V) {
    const { D, W, w, h, E } = this, { wide, pad, k } = G, B = D.bolts, R = D.rain, F = D.feels, M = D.moon, e = D.event, c = this.card._config, q = 1 - E, list = [], solid = [], keep = (x, y, a, b) => solid.push(b ? [x - a, y - b, x + a, y + b] : { ring: [x, y, a] }), add = (show, cls, html, ...spots) => { last = show * q > 0.35 ? { show: show * q, cls, html, spots } : null; if (last) list.push(last); }, /* the sensor behind the last ones, and fewer words for a tight place */ about = (id) => { if (last && id) last.id = id; }, less = (html) => { if (last) last.less = html; }, lines = (...l) => l.filter(Boolean).map((n) => `<span>${n}</span>`).join(""), r = G.rose.full; let last = null;
    const right = (x) => x < w * (wide ? 0.72 : 0.5), both = (x, y, a, to = right(x)) => { const p = [x + a, y, 0, 0.5], m = [x - a, y, 1, 0.5]; return to ? [p, m] : [m, p]; }, away = (x) => (Math.abs(x - G.nx) > 20 ? x > G.nx : right(x)), side = (x) => (right(x) ? "feel" : "feel end"), dot = (c) => `<i style="background:${c}"></i>`;
    const edge = (x0, x1) => { const l = G.ridge.slice(clamp(Math.floor((x0 / w) * N), 0, N), clamp(Math.ceil((x1 / w) * N), 0, N) + 1); return [Math.min(...l), Math.max(...l)]; }, soft = K.bolts > 0.35 ? this.strikes.map(([x, y, s]) => [x - s * 0.22, y - s, x + s * 0.24, y]) : [], halo = [], behind = (l, x, y, r) => l.push({ ring: [x, y, r], sky: true });
    if (K.wind > 0.35) keep(G.rose.x, G.rose.y, r);
    const next = K.moon < 0.35 ? "" : e ? (V.line * K.sky > 0.5 ? `<p class="next">${dot(e.color)}<b>${e.name}</b><br>${e.at(D.now).line}${e.veil ? `<br>${e.veil}` : ""}</p>` : "") : D.soon ? `<p class="next">${dot(D.soon.color)}${D.soon.name} ${D.soon.when}</p>` : "", diff = W.diff(D), humid = W.humid(D);
    add(1, "lead", `${c.show_header ? `<p>${D.place ? `${D.place}, ` : ""}${D.time}</p>` : ""}${K.temp > 0.35 ? `<h2${tap(c.temp_entity)}>${W.deg(D.temp.now)}</h2>${diff ? `<p class="say">${diff}</p>` : ""}${humid ? `<p${tap(c.humidity_entity)}>${humid}</p>` : ""}` : ""}${next}`, [pad, pad, 0, 0]);
    const speed = W.speed(D.wind.now, true), gust = W.gusts(D), from = W.wind_from(D); add(K.wind, "in", `<b style="font-size:${Math.round(r * lerp(0.38, wide ? 0.25 : 0.3, V.rose) * Math.min(1, 3 / speed.length + 0.12))}px">${speed}</b><i>${W.windUnit}</i>`, [G.rose.x, G.rose.y, 0.5, 0.5]); about(c.wind_entity);
    if (wide) add(K.wind, "side", `<strong>${W.force(D.wind.now)}</strong>${lines(from, gust)}`, ...(G.rose.x > w * 0.8 ? [[G.rose.x - r - 30 * k, G.rose.y, 1, 0.5], [w - pad, G.rose.y + r + 24, 1, 0]] : [[G.rose.x + r + 30 * k, G.rose.y - r * 0.4, 0, 0.5], [G.rose.x - r - 30 * k, G.rose.y - r * 0.4, 1, 0.5]]), (_, a, b) => { const y = G.rose.y + r + 22, [top, low] = edge(G.rose.x - a / 2, G.rose.x + a / 2); return [G.rose.x, y + b < top - 4 ? y : Math.max(y, low + 10), 0.5, 0]; }), less(`<strong>${W.force(D.wind.now)}</strong>${lines(gust || from)}`); else add(K.wind, "side", lines(D.wind.known ? big(W.from(D)) : W.force(D.wind.now), gust), [w - pad, G.rose.y + r + 10, 1, 0]); about(D.wind.known ? c.direction_entity : c.wind_entity);
    const below = K.wind > 0.35 && G.rose.x > w * 0.8 ? G.rose.y + r + (wide ? 26 : 56) : pad; if (B.count) { add(K.bolts, "side", W.bolts(D, wide).map((n, i) => (i ? `<span>${n}</span>` : `<strong>${n}</strong>`)).join(""), [w - pad, below, 1, 0], [w - pad, below + 92 * k, 1, 0]); about(c.strikes_entity); }

    /* What it feels like: a value of its own, next to the thing that shows it */
    const deg = W.deg(F.now), name = W.of("temperature", "feels_like"), level = W.feels(D), why = wide ? `<span>${W.why(D)}</span>` : "", short = `<span>${name}</span><strong class="deg">${deg}</strong><span>${level}</span>`, felt = short + why, by = c.feels_source === "station" ? c.feels_entity : c.globe_entity || c.temp_entity;
    if (K.feels * V.globe > 0.35) { const { x, y, r: s } = G.globe; keep(x, y, s); add(K.feels * V.globe, "in", `<b style="font-size:${Math.round(s * 0.6 * Math.min(1, 4.6 / deg.length))}px">${deg}</b>`, [x, y, 0.5, 0.5]); about(by); add(K.feels * V.globe, side(x), `<span>${name}</span><strong>${level}</strong>${why}`, ...both(x, y, s + 18, away(x)), [clamp(x, pad + 40, w - pad - 34), y + s + 8, 0.5, 0], [clamp(x, pad + 40, w - pad - 34), y - s - 10, 0.5, 1]); about(by); less(`<span>${name}</span><strong>${level}</strong>`); }
    if (K.feels * V.layer > 0.35) {
      const y = G.Y(F.now), y0 = G.Y(D.temp.now), at = (dir) => { const x0 = (a) => (dir > 0 ? G.nx + 30 : G.nx - 30 - a), band = (x, a) => { const i = clamp(Math.floor((x / w) * N), 0, N), l = [...F.list.slice(i, clamp(Math.ceil(((x + a) / w) * N), 0, N) + 1), ...D.temp.days[0].slice(i, clamp(Math.ceil(((x + a) / w) * N), 0, N) + 1)].filter(known).map(G.Y); return l.length ? [Math.min(...l), Math.max(...l)] : [y, y]; };
        return [(_, a, b) => { const x = x0(a), top = Math.min(edge(x, x + a)[0], band(x, a)[0]) - 12; return Math.min(y, y0) - top < 96 * k ? [x, Math.min(top, y + b / 2), 0, 1] : [-999, 0, 0, 0]; }, (_, a, b) => { const x = x0(a), low = Math.max(band(x, a)[1], y - b / 2) + 12; return low + b < G.shore - 24 ? [x, low, 0, 0] : [-999, 0, 0, 0]; }, (_, a) => [x0(a), y, 0, 0.5]]; };
      keep(G.nx, (y + y0) / 2, 14, Math.abs(y - y0) / 2 + 14); add(K.feels * V.layer, side(G.nx), `<em>${name}</em> <b class="deg">${deg}</b><span>${level}${wide ? `. ${W.why(D)}` : ""}</span>`, ...((p, q) => [p[0], q[0], q[1], p[1], p[2], q[2]])(at(right(G.nx) ? 1 : -1), at(right(G.nx) ? -1 : 1))); about(by); less(short);
    }
    if (K.feels * V.person > 0.35) { const P = G.person; if (D.rain.now > 0.1) keep(P.x, P.y - P.high * 0.75, P.high * 0.38, P.high * 0.76); else keep(P.x, P.y - P.high * 0.5, P.high * 0.24, P.high * 0.54); add(K.feels * V.person, side(P.x), felt, ...both(P.x, P.y - P.high * 0.56, P.high * (D.rain.now > 0.1 ? 0.42 : 0.26) + 16, away(P.x))); about(by); less(short); }
    if (K.feels * V.steps > 0.35) {
      const S = this.stepsOf(G), tall = S.list.map((q) => [Math.min(G.Y(q.from), G.Y(q.to)), Math.max(G.Y(q.from), G.Y(q.to))]); S.list.forEach((q, i) => solid.push([q.x - S.wide / 2, tall[i][0], q.x + S.wide / 2, tall[i][1]]));
      const ax = S.side > 0 ? 0 : 1, ex = S.end + S.side * (wide ? 20 : 15); add(K.feels * V.steps, S.side > 0 ? "feel" : "feel end", short, ...[0, 16, -16, 32, -40].map((d) => [ex, G.Y(S.to) + d * k, ax, 0.5]), [(G.nx + S.end) / 2, Math.min(G.Y(S.to), ...tall.map((q) => q[0])) - 52, 0.5, 1]); about(by);
      S.list.forEach((q, i) => { const by = `<b>${q.by > 0 ? "+" : "\u2212"}${W.gap(q.by, 0)}</b>`; add(K.feels * V.steps, "step", `${by}<span>${q.name}</span>`, [q.x, tall[i][0] - 6, 0.5, 1], [q.x, tall[i][1] + 6, 0.5, 0]); less(by); });
    }

    /* The sun and the moon */
    const until = M.next ? W.moon(M.next.up, M.next.t) : "", m = this.moonAt(G, K, V), up = M.height > -0.8 && K.moon > 0.35, own = e && this.join > 0.35 ? { lunar: "moon", super: "moon", shine: "moon", solar: "sun" }[e.id] || "sky" : "", hot = own ? `<strong>${dot(e.color)}${e.name}</strong>${lines(e.at(D.now).line, e.veil)}` : "", event = (cls, ...spots) => { add(this.join, cls, hot, ...spots); if (last) last.late = 1; };
    if (K.sun > 0.35) {
      const sx = G.nx, sy = G.S(D.sun.height, sx), sr = this.sunR(G) * 2 + 14;
      if (D.sun.height > -0.8) { behind(solid, sx, sy, this.sunR(G)); if (own === "sun") event("feel", [sx + sr, sy, 0, 0.5], [sx - sr, sy, 1, 0.5]); else { add(W.sun(D) ? K.sun : 0, "tag", W.sun(D), [sx + sr, sy, 0, 0.5], [sx - sr, sy, 1, 0.5], [sx, sy - sr, 0.5, 0.5]); about(c.uv_entity); } }
      else if (known(D.sun.again)) { const i = G.X(D.hourOf(known(D.sun.rise) ? D.sun.rise : D.sun.again)); add(K.sun * (V.giant > 0.5 ? 0 : 1), "tag", `${W.of("solar", "field_sunrise")} ${D.clock(D.sun.again)}`, [Math.max(pad, i + 14), G.hill(i) - 20, 0, 0.5]); }
    }
    if (up && M.height > 1 && (D.night || M.lit > 0.02)) {
      const ring = m.r * 1.24 + 26, s = D.night && V.giant > 0.5 ? ring : m.r * (D.night && V.small > 0.5 ? 2 : 1.12) + 14; behind(solid, m.x, m.y, D.night && V.giant > 0.5 && wide ? m.r * 1.3 : m.r); if (D.night && V.giant > 0.5) { behind(solid, m.x, m.y - m.r * 1.24, m.r * 0.13); behind(halo, m.x, m.y, m.r * 1.3); } const lit = W.t("moon_lit", { n: Math.round(M.lit * 100) });
      if (own === "moon") event("feel", ...both(m.x, m.y, s), [m.x, m.y + s, 0.5, 0]);
      else if (D.night && V.giant > 0.5) { add(K.moon, "feel", `<strong>${M.name}</strong>${lines(lit, until, W.month(D))}`, [m.x + ring, m.y - ring * 0.25, 0, 0.5], [m.x + ring, m.y + 30, 0, 0.5], (box) => [pad, box[3] + 16, 0, 0]); less(`<strong>${M.name}</strong>${lines(until || lit)}`); }
      else if (D.night && V.big > 0.5) add(K.moon, side(m.x), `<strong>${M.name}</strong>${lines(lit)}`, ...both(m.x, m.y, s), [m.x, m.y + s, 0.5, 0]);
      else if (D.night || (wide && M.lit > 0.03)) add(K.moon, "tag", M.name, ...both(m.x, m.y, s), [m.x, m.y + s + 6, 0.5, 0.5]);
      if (D.night && V.big > 0.5 && M.way) for (const [t, i] of [[M.rise, 0], [M.set, 60]]) { const x = along(M.way[i].az, M.north) * w; add(K.moon, "tag", W.moon(!i, t), [x + (i ? 12 : -12), G.hill(x) - 16, i ? 0 : 1, 0.5], [x, G.hill(x) - 16, 0.5, 0.5]); }
    } else if (K.moon > 0.35 && D.night && V.small < 0.5 && M.way) { const x = along(M.way[0].az, M.north) * w; add(K.moon, "tag", W.moon(true, M.rise), [x + 14, G.hill(x) - 18, 0, 0.5], [x - 14, G.hill(x) - 18, 1, 0.5]); }
    if (own === "sky") { const n = e.at(D.now), [x, y] = e.id === "pair" ? this.duo(G, n.a) : e.id === "iss" ? this.pass(G, e.way(0.5)) : [w * (wide ? 0.55 : 0.5), h * (wide ? 0.2 : 0.42)]; if (e.id === "iss") for (let i = 0; i < 49; i += 2) { const [a, b] = this.pass(G, e.way(i / 48)); halo.push([a - 8, b - 6, a + 8, b + 6]); } if (e.id === "pair") keep(x, y, 14); event(e.id === "aurora" || e.id === "meteor" ? "mid" : side(x), ...(e.id === "aurora" || e.id === "meteor" ? [[x, y, 0.5, 0.5], [x, y + 70, 0.5, 0.5]] : e.id === "iss" ? [[x, y + 26, 0.5, 0], [x, y + 80, 0.5, 0]] : [...both(x, y, 30), [x, y + 28, 0.5, 0], [x, y - 28, 0.5, 1]])); }

    const { today, week, month, ground } = G, L = []; if (K.rain > 0.35) { if (R.month) L.push([month, D.month, R.month, c.monthly_entity]); if (week) L.push([week, W.of("rain", "field_week"), R.week, c.weekly_entity]); if (known(R.today)) L.push(today ? [today, W.of("rain", "field_today"), R.today, c.daily_entity || c.rate_entity] : [0, W.t("rain_none"), null, c.daily_entity || c.rate_entity]); }
    const amount = (name, mm) => `${name}${mm === null ? "" : ` <b>${W.mm(mm)}</b>`}`; if (G.many && L.length) { const l = [...L].reverse(), line = (n) => l.slice(0, n).map((q) => amount(q[1], q[2])).join(" \u00b7 "); add(K.rain, "level", line(3), [w - pad, ground - month + 18, 1, 0.5]); about(l[0][3]); less(line(2)); }
    else L.forEach(([v, name, mm, id], i) => { const under = L[i + 1] ? L[i + 1][0] : 0, line = v ? ground - lerp(under, v, 0.5) : ground - Math.min(22, month * 0.22); add(K.rain, "level", amount(name, mm), [w - pad, v && !under && L.length === 2 && !today ? ground - month * 0.62 : line, 1, 0.5]); about(id); });
    if (R.now && wide) { add(K.rain, "level", W.t("rain_now", { rate: W.mm(R.now, "/h") }), [w - pad, ground - month - 20, 1, 0.5], ...[0.84, 0.8, 0.76].map((v) => [w * v, ground - Math.max(month - 16, 14), 0.5, 0.5]), [w * 0.8, ground - month - 20, 0.5, 0.5]); about(c.rate_entity); }
    /* The next days stand on the ground next to a few plants when there is room for them, otherwise below the temperature */
    const degrees = (d) => `<b>${W.deg(d.hi, 0)}</b>${known(d.lo) ? ` ${W.deg(d.lo, 0)}` : ""}`, ahead = D.ahead.days.slice(0, wide ? 4 : 3), days = (list) => list.map((d) => `<div>${weatherSign(d.cond, 28)}${degrees(d)}<span>${d.short}</span></div>`).join("");
    const low = K.plants > 0.35 && G.few, others = low ? this.beside(K, up && M.height > 1 && (D.night || (wide && M.lit > 0.03))) : [], spots = this.spots(G), down = low && K.ahead > 0.35 && ahead.reduce((sum, d) => sum + this.shelf.air + (wide ? 37 : 0) + plain(degrees(d)).length * (wide ? 8.2 : 7), 0) <= this.shelf.to - this.shelf.from;
    if (down) { const week = [...D.ahead.days, ...D.ahead.later].map((d) => [weatherSign(d.cond, 28), degrees(d), d.short, c.weather_entity]); this.shelf.days = week.length; others.unshift(...week); }
    else { add(K.ahead, "days", days(ahead), (box) => [pad, box[3] + (wide ? 22 * k : 14), 0, 0], () => [pad, Math.max(...taken.filter((o) => !o.ring && Math.abs(o[0] - pad) < 2 && o[3] < G.shore).map((o) => o[3])) + (wide ? 20 * k : 13), 0, 0]); about(c.weather_entity); less(days(ahead.slice(0, 2))); }
    const line = ground + G.axis + (h - ground - G.axis) * 0.6; if (K.plants > 0.35) spots.forEach(([px, P, cut]) => { const wet = `<b>${W.num(P.wet)}%</b>`; add(K.plants, `plant${P.dry ? " dry" : ""}`, `${wet}<span${cut ? ` style="max-width:${cut}px"` : ""}>${P.name}</span>`, [px, line, 0.5, 0.5]); about(P.id); less(wet); });
    if (others.length) add(K.plants, "shelf", others.map(([sign, value, name, id]) => `<div${tap(id)}>${sign}<p>${value}</p><span>${name}</span></div>`).join(""), [w - pad, wide ? line : line + 19, 1, wide ? 0.5 : 1]);
    if (K.temp > 0.35) for (const o of wide ? [3, 6, 9, 12, 15, 18, 21] : [6, 12, 18]) add(K.temp, "hour", D.axis(o), [G.X(D.at(o)), K.plants > 0.35 && K.rain < 0.35 ? ground + 17 * k : G.shore - 14, 0.5, 0.5]);
    const rank = (l) => (l.cls === "hour" ? 2 : l.late || 0); list.sort((a, b) => rank(a) - rank(b)); put(this.words, list.map((l) => `<div class="${l.cls}" style="--k:${n1(k * 10) / 10}"${tap(l.id)}>${l.html}</div>`).join(""));
    const calmed = []; let taken = [...solid], lead = [0, 0, 0, 0]; list.forEach((l, i) => { l.node = this.words.children[i]; if (l.cls === "shelf") this.shelve(l.node, G); l.size = [l.node.offsetWidth, l.node.offsetHeight]; });
    /* What matters always gets a place: the nearest free one, first with air around it, then closer to its neighbors */
    const inside = (o) => edge(o[0], o[2])[1] < o[1] - 3, hit = (o, m, gap = 2) => { let deep; return m.some((n) => n.sky && (deep ??= inside(o)) ? false : n.ring ? Math.hypot(Math.max(o[0] - n.ring[0], 0, n.ring[0] - o[2]), Math.max(o[1] - n.ring[1], 0, n.ring[1] - o[3])) < n.ring[2] + 5 : o[0] < n[2] + 4 + gap && o[2] > n[0] - 4 - gap && o[1] < n[3] + gap && o[3] > n[1] - gap); };
    const roam = (from, gap, reach, over) => { const fits = (o) => o[0] >= pad - 6 && o[2] <= w - pad + 6 && o[1] >= pad - 6 && o[3] <= G.shore - 6 && !hit(o, taken, gap) && (over || !hit(o, halo)); let second = null; for (let d = 8; d < reach; d += 8) for (const [x0, y0, x1, y1, ax] of from) for (let n = 0; n < 24; n++) { const dx = Math.cos((n / 24) * TAU) * d * k * 1.25, dy = Math.sin((n / 24) * TAU) * d * k, o = [x0 + dx, y0 + dy, x1 + dx, y1 + dy, ax]; if (!fits(o)) continue; if (!hit(o, soft)) return o; second = second || o; } return second; };
    const find = (l, a, b, last) => {
      const always = l.cls === "in" || l.cls === "lead", block = /^(side|feel|days|mid)/.test(l.cls), green = l.cls === "tag" && K.plants > 0.35 ? spots.map(([px]) => [px - 46 * k, ground - 122 * k, px + 46 * k, ground]) : [];
      const all = l.spots.map((s) => { const [px, py, ax, ay] = typeof s === "function" ? s(lead, a, b) : s; return [px - a * ax, py - b * ay, px + a * (1 - ax), py + b * (1 - ay), ax]; }), ok = (gap) => all.filter((o) => always || (o[0] >= 4 && o[2] <= w - 4 && (!block || o[3] < G.shore) && !hit(o, taken, gap) && !hit(o, green)));
      const can = ok(block ? 9 : 2), free = can.filter((o) => !hit(o, halo)), good = free.find((o) => !hit(o, soft)) || free[0]; if (good) return good; if (!block) return can[0];
      const from = all.filter((o) => o[0] > -400).slice(0, 3), go = (gap, reach, over) => roam(from, gap, reach, over), far = l.cls === "days" ? 210 : 90; return go(10, far) || go(3, far + 40) || can[0] || (last && (go(10, 380) || go(3, 380) || go(3, 380, true) || ok(2)[0]));
    };
    /* Everybody in turn; when something that matters finds no place, the words of an event get theirs earlier */
    const swap = (l, html) => { if (l.now === html || (!l.now && html === l.html)) return; l.node.innerHTML = l.now = html; this.words._html = null; }, tight = (l) => { swap(l, l.less); return [l.node.offsetWidth, l.node.offsetHeight]; };
    const lay = (order) => { taken = [...solid]; lead = [0, 0, 0, 0]; const all = order.map((l) => { let free = find(l, ...l.size, !l.less), less = false; if (!free && l.less) { free = find(l, ...(l.tight ||= tight(l)), true); less = true; } if (free) taken.push(free); if (free && l.cls === "lead") lead = free; return { l, free, less }; }); return { all, taken, lead, miss: all.filter((q) => !q.free && /^(side|feel|days|mid)/.test(q.l.cls)).length }; };
    const late = list.filter((l) => l.late), rest = list.filter((l) => !l.late), before = (cls) => { const i = rest.findIndex((l) => cls.test(l.cls)); return [...rest.slice(0, i), ...late, ...rest.slice(i)]; }; let plan = lay(list); if (plan.miss && late.length) for (const o of [/^(days|hour)/, /^(side|feel|tag|step|hour)/]) { const p = lay(before(o)); if (p.miss < plan.miss) plan = p; if (!plan.miss) break; }
    ({ taken, lead } = plan); this.lead = [lead[2], lead[3]];
    for (const { l, free, less } of plan.all) { const { node } = l; node.style.visibility = free ? "" : "hidden"; if (!free) continue; swap(l, less ? l.less : l.html); if (/^(lead|days|side|feel|tag|mid|step|level)/.test(l.cls)) calmed.push(free); if (/^(side|feel)/.test(l.cls)) node.style.textAlign = free[4] > 0.9 ? "right" : free[4] > 0.4 ? "center" : "left"; node.style.left = `${Math.round(free[0])}px`; node.style.top = `${Math.round(free[1])}px`; node.style.opacity = clamp((l.show - 0.35) / 0.5); }
    this.calmed = E > 0.5 ? [[0, 0, wide ? w * 0.42 : w, wide ? 330 * k : 230]] : calmed; if (K.wind * V.trees > 0.02) { const moon = up && D.night ? this.moonAt(G, K, V) : null, ring = moon && V.giant > 0.5 ? D.moon.month.filter((q) => Math.abs(q.off) < 15).map((q) => { const n = (q.off * 12.19 - 90) * RAD, px = moon.x + moon.r * 1.24 * Math.cos(n), py = moon.y + moon.r * 1.24 * Math.sin(n), s = moon.r * 0.06; return [px - s, py - s, px + s, py + s]; }) : []; this.plantWood(G, [...taken.map((n) => (n.ring ? [n.ring[0] - n.ring[2], n.ring[1] - n.ring[2], n.ring[0] + n.ring[2], n.ring[1] + n.ring[2]] : n)).filter((n) => !moon || Math.abs((n[0] + n[2]) / 2 - moon.x) > 1 || Math.abs((n[1] + n[3]) / 2 - moon.y) > 1), ...ring]); }
    this.svg.setAttribute("viewBox", `0 0 ${w} ${h}`); const z = (wide ? 1.12 * k : 0.7 * k) * ease(K.plants) * Math.min(1, this.dense);
    put(this.svg, K.plants < 0.02 ? "" : spots.map(([px, P], i) => `<g transform="translate(${Math.round(px)} ${Math.round(ground + this.bump(px) + 5)}) scale(${Math.round(z * lerp(0.9, 1.12, hash(i + 2)) * 100) / 100})" style="--d:${-i * 0.9}s">${P.svg}</g>`).join(""));
  }
  /* The plants stand in a row. Five and six take most of the width, many of them on a phone all of it, and get smaller. A few stand close together, and the ground on their right belongs to others. */
  spots(G) {
    const { D, w } = this, { parts, weather_entity } = this.card._config, { wide, many, few, pad, k } = G, list = D.plants, n = list.length, phone = w < 600, left = !phone ? pad + 60 * k : many ? 36 : 50, end = !phone ? w * 0.7 : many ? w - 36 : w * 0.55, row = (a, step, cut) => { this.dense = n > 1 ? clamp(step / (78 * k), 0.6, 1) : 1; return list.map((P, i) => [a + step * i, P, cut && cut(a + step * i)]); };
    this.shelf = null; if (!few) return row(left, (end - left) / (n - 1));
    /* A long name needs more room, and on a wide screen there is more for everybody. What is still too long ends with dots.
       guests: how many may stand next to them. It's the same all day, so no plant moves when the moon comes up or the forecast comes in. */
    const near = (wide ? 140 : phone ? 88 : 100) * k, long = list.map((P) => plain(P.name).length * 7), a = clamp(pad - 5 + long[0] / 2, left, left + (wide ? 60 : 14) * k), wish = Math.max(...long) + 12, own = wide ? Math.min(wish, near * 1.75) : wish < near * 1.3 ? wish : near, guests = (weather_entity && parts.includes("forecast") ? 4 : 0) + parts.includes("moon") + parts.includes("sun");
    const step = Math.min(Math.max(clamp(wide ? (w - pad - a) / (n + guests) : 0, near, near * 1.3), own), n > 1 ? (end - a) / (n - 1) : Infinity), last = a + step * (n - 1), cut = (x) => Math.floor(Math.min(step - 7, (x - pad + 8) * 2));
    this.shelf = { from: last + Math.max(Math.min(long[n - 1], cut(last)) / 2, (wide ? 54 : 34) * k), to: w - pad, air: (wide ? 26 : phone ? 10.5 : 18) * k, days: 0 }; return row(a, step, cut);
  }
  /* Who stands on the ground next to a few plants, besides the next days: the moon, unless the sky says it already, and the light of the day. [picture, value, name, sensor] */
  beside(K, told) {
    const { D, W } = this, M = D.moon, S = D.sun, list = [];
    if (K.moon > 0.35) { if (!told) list.push([moonSign(M.lit, M.age < 180 === !D.south), `<b>${Math.round(M.lit * 100)}%</b>`, M.name]); const dark = M.lit > 0.985, when = dark ? M.fresh : M.full; if (when) list.push([moonSign(dark ? 0 : 1, true), `<b>${D.dayOf(when.t ?? when)}</b>`, W.of("lunar", dark ? "field_new" : "field_full")]); }
    if (K.sun > 0.35 && known(S.rise) && S.set > S.rise) { const m = Math.round((S.set - S.rise) / MIN); list.push([DAYLIGHT, `<b>${Math.floor(m / 60)}</b> h <b>${m % 60}</b> min`, W.of("solar", "field_daylight")]); } return list;
  }
  /* As many of them as fit, with the same air between all: the next days first, then the moon and the light. The end of the week only where there is a lot of room. */
  shelve(node, { wide, k }) {
    const { from, to, air, days } = this.shelf, all = [...node.children], room = to - from, most = wide ? 4 : 3, rank = (i) => (i >= days ? 1 : i < most ? 0 : 2); node.style.gap = "0px"; for (const n of all) n.style.display = "";
    const size = all.map((n) => n.offsetWidth), on = new Set(); let sum = 0, over = false;
    for (const i of all.map((_, i) => i).sort((a, b) => rank(a) - rank(b) || a - b)) { const day = i < days; if ((day && over) || sum + size[i] + (rank(i) > 1 ? 62 * k : air) * (on.size + 1) > room) over = over || day; else { sum += size[i]; on.add(i); } }
    all.forEach((n, i) => { if (!on.has(i)) n.style.display = "none"; }); node.style.gap = `${Math.floor(Math.min((wide ? 150 : 46) * k, (room - sum) / Math.max(1, on.size)))}px`;
  }
}
Object.assign(Landscape.prototype, SkyPart, WindPart, FeelsPart);
Landscape.CSS = `
  .stage canvas,.garden,.words,.show{position:absolute;left:0;top:0;width:100%;height:100%}.stage{font-size:15px;line-height:1.35}
  .sway{animation:sway 4.6s ease-in-out infinite alternate;animation-delay:var(--d,0s)}@keyframes sway{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg)}}.quiet .sway{animation:none}
  .words>div{position:absolute;left:0;top:0;white-space:nowrap;text-shadow:0 1px 10px #0b1a3866}.words b,.words strong{font-weight:500}.words strong,.words span{display:block}
  .lead{font-size:calc(17px*var(--k))}.lead h2{font-size:calc(118px*var(--k));line-height:1;font-weight:300;letter-spacing:-.045em;margin:.02em 0 .04em -.05em}.lead .say{font-size:calc(22px*var(--k));font-weight:500}
  .lead h2,.lead p{width:max-content}
  .words .in{text-align:center;line-height:1.05;text-shadow:none}.words .in i{font-style:normal;font-size:12px;display:block}
  .words .side,.words .end{text-align:right}.side strong,.feel strong{font-size:calc(24px*var(--k));line-height:1.25}
  .words .level,.words .plant{text-shadow:none}.level b{margin-left:8px}.words .hour{font-size:13px}
  .words .plant{text-align:center;line-height:1.25}.plant span{overflow:hidden;text-overflow:ellipsis}.plant b{font-size:18px}.plant.dry b{color:#ffcf5a}
  .tip{position:absolute;left:0;top:0;pointer-events:none;background:#0b1a38e0;border-radius:9px;padding:7px 12px;font-size:14px;line-height:1.35;white-space:nowrap;text-align:center}.tip b{font-weight:500;font-size:17px}.tip span{display:block}
  .lead .next{margin-top:.7em;line-height:1.4}.words .next b{font-weight:500}.next i,.feel i,.mid i{display:inline-block;width:.62em;height:.62em;border-radius:50%;margin-right:.5em}.words .mid{text-align:center}.mid strong{font-size:calc(24px*var(--k));line-height:1.25}
  .words .deg{font-size:calc(46px*var(--k));line-height:1.05;letter-spacing:-.035em;margin:0 0 .04em -.03em}.words .step{text-align:center;font-size:13px;line-height:1.25}.step b{font-size:17px}.words .end .deg{margin-right:-.03em}.words em{font-style:normal;font-size:calc(18px*var(--k));font-weight:500}.words b.deg{font-weight:500;font-size:calc(38px*var(--k));margin-left:.12em}
  .show{pointer-events:none}.show [data-e]{pointer-events:auto}.show .head{position:absolute;left:clamp(32px,3.5*var(--vw),64px);top:clamp(28px,5.4*var(--vh),64px);width:min(43%,760px);font-size:clamp(16px,1.25*var(--vw),21px);line-height:1.45;text-shadow:0 1px 12px #0b1a3880}
  .show h2{font-size:clamp(46px,5.5*var(--vw),96px);line-height:1.02;font-weight:300;letter-spacing:-.04em;margin:.12em 0 .22em -.04em;text-wrap:balance}.show .say{font-size:1.24em;font-weight:500;margin-bottom:.35em}
  .ticks div{position:absolute;transform:translateX(-50%);text-align:center;font-size:14px;line-height:1.3;white-space:nowrap}.ticks b{display:block;font-weight:500;font-size:16px}.names span{position:absolute;left:0;top:0;font-size:16px;font-weight:500}
  .show .now{position:absolute;left:clamp(32px,3.5*var(--vw),64px);right:clamp(32px,3.5*var(--vw),64px);bottom:18px;display:flex;gap:clamp(24px,4*var(--vw),72px);font-size:14px;line-height:1.3;white-space:nowrap}.now b{display:block;font-weight:500;font-size:18px}
  .words .days{display:flex;gap:calc(26px*var(--k))}.days b{font-weight:500}
  .words .shelf{display:flex;width:max-content;text-shadow:none;line-height:1.25}.shelf>div{display:grid;grid-template-columns:auto auto;column-gap:9px;align-items:center;flex:none}.shelf svg{grid-row:1/3;display:block}.shelf b{font-size:18px}.shelf .c{fill:#fff}.shelf .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
  .narrow{font-size:14px}.narrow .lead h2{font-size:calc(84px*var(--k))}.narrow .lead .say{font-size:calc(17px*var(--k))}.narrow .lead{font-size:calc(14px*var(--k))}.narrow .side strong,.narrow .feel strong{font-size:18px}.narrow .plant b,.narrow .shelf b{font-size:16px}.narrow .shelf>div{display:block;text-align:center}.narrow .shelf svg{margin:0 auto 1px;width:24px;height:24px}.narrow .words .days{gap:16px}.narrow .words .deg{font-size:34px}.narrow .words em{font-size:15px}.narrow .words b.deg{font-size:28px}.narrow .mid strong{font-size:18px}
  .narrow .head{left:18px;right:18px;top:16px;width:auto;font-size:14px}.narrow .show h2{font-size:calc(43px*var(--z))}.narrow .show .now{left:18px;right:18px;bottom:12px;gap:8px;justify-content:space-between;font-size:12px}.narrow .now b{font-size:16px}.narrow .ticks div{font-size:12px}.narrow .ticks b{font-size:14px}
`;

class MaiHaLandscapeCard extends Dashboard {}
MaiHaLandscapeCard.Scene = Landscape;
MaiHaLandscapeCard.LOOKS = { moon: ["small", "big", "giant"], events: ["full", "join", "line"], wind: ["lines", "stream", "trees", "rose"], feels_like: ["globe", "layer", "person", "steps"] };
MaiHaLandscapeCard.spec = specOf("landscape", "mai-ha-landscape-card", MaiHaLandscapeCard.LOOKS, { moon: "big", wind: "lines", feels_like: "globe" });
register(MaiHaLandscapeCard, { findSensors: findAll });

/*
 * Dial: an instrument made of light. The disc is a clock with 24 hours and your horizon at the same time: noon lies in the south,
 * where the sun stands highest, midnight in the north. Sun and moon move around it at their true height. Seen from above (front) or from
 * the side (tilt). Every mark is a value, nothing is there for show. K: how much of each part is there, V: the same for each look (0 to 1).
 */
class Dial {
  constructor(host, card) {
    host.innerHTML = `<canvas role="img"></canvas><div class="hub"></div><div class="cols"><div class="side left"></div><div class="side right"></div></div><div class="ev" hidden></div>`;
    [this.canvas, this.hub, this.cols, this.ev] = host.children; [this.left, this.right] = this.cols.children; this.host = host; this.card = card; this.W = card.W; this.air = new LIB.wind.Air(); this.z = 1; this.t = 0; this.look = null; this.lean = [0, 0]; this.aim = [0, 0]; this.fade = 1; this.E = this.join = this.m = this.turn = this.shift = 0; this.R = 1; this.day = 1; this.family = "sans-serif";
    /* The finger turns the hand, and the whole thing leans a little towards it */
    const point = (e) => { const b = host.getBoundingClientRect(), x = (e.clientX - b.left) / this.z - this.cx, y = (e.clientY - b.top) / this.z - this.cy, s = this.sp || 1, d = Math.hypot(x, y / s) / this.R; this.aim = [clamp(x / this.w, -0.5, 0.5) * 2, clamp(y / this.h, -0.5, 0.5) * 2]; this.look = d < 1.1 && d > 0.2 ? (((Math.atan2(x, -y / s) - this.yaw) / TAU) * 24 + 36) % 24 : null; };
    host.addEventListener("pointermove", point); host.addEventListener("pointerdown", point); host.addEventListener("pointerleave", () => { this.look = null; this.aim = [0, 0]; });
  }
  data(D) {
    const uid = D.event ? D.event.uid : ""; if (uid !== this.uid) { this.uid = uid; this.tape = null; } this.D = D; this._key = ""; const sky = skyAt(D.sun.height), day = ease((D.sun.height + 8) / 16), gray = ease((D.cloud - 0.4) / 0.6); this.day = day;
    this.back = [mix(mix(sky[0], "#33425a", gray * 0.7), "#040817", lerp(0.74, 0.68, day)), mix(mix(sky[1], "#8593a6", gray * 0.8), "#0a1b3a", lerp(0.82, 0.78, day))]; this.host.style.background = this.back[0];
    /* Colors that stay the same for this day */
    this.warm = D.temp.days[0].map((v) => (known(v) ? heat(v) : null)); this.next = D.ahead.list.map((v) => (known(v) ? heat(v) : null)); this.rim = D.sun.path.map((el) => { const s = skyAt(el); return mix(mix(s[0], s[1], el < 0 ? 0.45 + 0.4 * ease((el + 9) / 8) : lerp(0.92, 0.6, ease((el - 5) / 14))), el < -6 ? "#4a5fc0" : "#ffffff", el < -6 ? 0.4 : 0.12); });
    const all = [...D.temp.days[0], ...D.temp.days[1], ...D.feels.list, ...D.ahead.list, D.feels.now, D.temp.now].filter(known); this.lo = Math.min(...all); this.hi = Math.max(...all, this.lo + 9); this.shift = D.hourOf(D.sun.noon) - 12; this.write();
  }
  /* Wide: words left and right of the dial. Tall: the dial on top, the words below it. */
  isWide(w, h) { return w >= 820 && w > (h || 600) * 1.08; }
  shape(w, wide) { const form = { tall: !wide, narrow: w < 820, phone: !wide && w < 600 }, key = Object.values(form).join(); if (key === this._form) return; this._form = key; this._key = ""; this.told = null; this.wide = wide; for (const name in form) this.host.classList.toggle(name, form[name]); }
  /* The height that it needs with this width. h: how high the place is anyway, 0 when nobody knows. */
  need(w, h) { if (this.isWide(w, h)) return 600; this.shape(w, false); return this.tall(w, h)[1]; }
  /* The box of the dial, a little taller than wide for the hours of an event, and everything with the words below it */
  tall(w, h) { const most = Math.min(w, 760), [words, event] = this.told || this.tell(), b = Math.round(1.06 * (w < 600 || !h ? most : clamp((h - 24 - words) / 1.06, 400, most))); return [b, Math.round(b + lerp(words, event, this.E) + 24)]; }
  /* How high the words are. Read only when all of them are in place, otherwise the card would twitch with every new value. */
  tell() { return (this.told = [this.cols.offsetHeight, this.E > 0.02 ? this.ev.offsetHeight : 0]); }
  size(w, h) {
    this.w = w; this.h = h; this._key = ""; this.shape(w, this.isWide(w, h)); this.lay(); this.family = getComputedStyle(this.host).fontFamily || "sans-serif"; this.pose(); const col = this.wide ? Math.max(150, w / 2 - this.R0[1] * 1.12 - clamp(w * 0.035, 24, 56) - 18) : 0; this.host.classList.toggle("slim", col < 215); this.host.style.setProperty("--col", `${Math.round(col)}px`);
  }
  /* Few words on a long screen: the dial moves down a little, and the words move to the bottom */
  lay() {
    if (this.wide) return; const [b, all] = this.tall(this.w, this.h), free = Math.max(0, this.h - all), low = b + Math.round(free * 0.76); if (b === this._box && low === this._low) return;
    this._box = b; this._top = Math.round(free * 0.36); this._low = low; this._key = ""; this.host.style.setProperty("--dial", `${low}px`);
  }

  /* ---- Space ---- */
  pose(sway = 0) {
    const { w, h, wide, m, t, lean } = this, box = wide ? w : this._box / 1.06; this.R0 = wide ? [Math.min(h * 0.416, w * 0.262), Math.min(h * 0.455, w * 0.285)] : [box / 2 / 1.16, box / 2 / 1.165]; const e = this.D && this.D.event, big = e && Dial.BIG.includes(e.id) ? this.E : 0, side = big && e.row ? 0.06 * big * Math.cos((this.D.hourOf(e.best) - 12) / 24 * TAU + this.turn) : 0; this.R = lerp(this.R0[0] * lerp(1, e && (e.row || e.id === "meteor" || !wide) ? 0.86 : 0.95, e ? this.E : 0), this.R0[1] * lerp(1, 0.91, big), m); this.cx = w / 2; this.cy = wide ? h * lerp(0.5, lerp(0.54, 0.513, big), m) : (this._top || 0) + box * lerp(0.51 + side, 0.55, m);
    const p = lerp(90, lerp(40, 50, big), m) * RAD + sway * m * (0.02 * Math.sin(t * 0.13) + lean[1] * 0.07); this.sp = Math.sin(p); this.cp = Math.cos(p); this.yaw = this.turn * this.E + sway * m * (0.045 * Math.sin(t * 0.09) + lean[0] * 0.1);
  }
  /* A point above the disc: hour of the clock, distance from the middle (1: the horizon), height */
  at(hour, r, z = 0) { const a = ((hour - 12) / 24) * TAU + this.yaw, y = r * Math.cos(a), up = y * this.sp + z * this.cp, k = 3.6 / (3.6 + y * this.cp - z * this.sp); return [this.cx + r * Math.sin(a) * this.R * k, this.cy - up * this.R * k, k]; }
  /* A value v from 0 to 1 that stands at r: it points outwards seen from above, and up when the disc is tilted */
  tip(hour, r, v, long, high) { return this.at(hour, r + v * long * (1 - this.m), v * high * this.m); }
  /* The sky: 0 degrees is the horizon. From above the height is a small step outwards, tilted it is the real dome. */
  sky(hour, el) { const e = el * RAD; return this.at(hour, lerp(1 + el * 0.0012, Math.cos(e), this.m), Math.sin(e) * this.m); }
  /* The moon stands where it really is: by its direction. From above it runs on a path of its own outside the clock. */
  lune(az, el) { const e = el * RAD; return this.at(this.to(az), lerp(1.078, Math.cos(e), this.m), Math.sin(e) * this.m); }
  /* The hour of the clock that lies in a direction */
  to(az) { return along(az, this.D.south) * 24 + this.shift; }

  /* How the rings share the room between the middle and the edge. A ring that is missing leaves its room to the others. */
  rings(K) {
    const { D, m } = this, T = Math.max(K.temp, K.feels), W = [["temp", 3.1, 1, T], ["rain", 1.05, 1.1, D.rain.today > 0.05 ? K.rain : 0], ["bolts", 1, 1.3, D.bolts.count ? K.bolts : 0], ["rose", 1.9, 2.3, K.wind]], share = (j, edge, hub, most) => { const gap = 0.024, sum = W.reduce((a, q) => a + q[j] * q[3], 0) || 1, n = W.reduce((a, q) => a + q[3], 0), unit = Math.min(most, (edge - hub - gap * n) / sum), out = {}; let r = edge; for (const q of W) { out[q[0]] = [r, r - q[j] * unit * q[3]]; r -= q[j] * unit * q[3] + gap * q[3]; } out.hub = r; return out; };
    const a = share(1, 0.855, this.wide ? 0.27 : 0.36, 0.13), b = share(2, 0.92, this.wide ? 0.33 : 0.4, 0.13), out = {}; for (const k in a) out[k] = k === "hub" ? lerp(a[k], b[k], m) : [lerp(a[k][0], b[k][0], m), lerp(a[k][1], b[k][1], m)]; return out;
  }

  /* ---- Light ---- */
  ray(g, P, c, width, a, shine = 1) { if (P.length < 2 || a < 0.01) return; g.lineJoin = g.lineCap = "round"; const path = () => { g.beginPath(); curve(g, P); }; for (const [k, v] of shine ? [[7, 0.06 * shine], [3, 0.14 * shine], [1, 1]] : [[1, 1]]) { g.strokeStyle = rgba(c, a * v); g.lineWidth = width * k; path(); g.stroke(); } }
  loop(g, r, z, c, a, width = 1, dash = []) { if (a < 0.01) return; g.strokeStyle = rgba(c, a); g.lineWidth = width; g.setLineDash(dash); g.beginPath(); for (let i = 0; i <= 96; i++) { const p = this.at(i / 4, r, z); g[i ? "lineTo" : "moveTo"](p[0], p[1]); } g.stroke(); g.setLineDash([]); }
  patch(g, h0, h1, r0, r1, n = 5) { g.beginPath(); for (let i = 0; i <= n; i++) { const p = this.at(lerp(h0, h1, i / n), r1); g[i ? "lineTo" : "moveTo"](p[0], p[1]); } for (let i = n; i >= 0; i--) { const p = this.at(lerp(h0, h1, i / n), r0); g.lineTo(p[0], p[1]); } g.closePath(); }

  frame(dt, K0, V) {
    const { D, w, h } = this, e = D.event, L = Landscape.prototype; this.t += dt; this.m = ease(V.tilt); this.E = e ? ease(V.full) * ease(K0.sky) * K0.moon : 0; this.join = e ? V.join * K0.sky * K0.moon : 0; const E = this.E, q = 1 - E; this.turn = e ? -(wrap180((this.to(e.look.az) - 12) * 15) * RAD) : 0;
    const soft = dt ? 1 - Math.exp(-dt * 4) : 1; this.lean = this.lean.map((v, i) => lerp(v, this.aim[i], soft));
    let T = L.play.call(this, dt); if (e && !e.live && E > 0.6 && this.look !== null) { const t = [-1, 0, 1].map((d) => D.midnight + (this.look + d * 24) * 4 * D.step).sort((a, b) => Math.abs(a - e.best) - Math.abs(b - e.best))[0]; T = clamp(t, e.from, e.to); this.free = true; }
    const K = { ...K0, feels: K0.feels * q, wind: K0.wind * q, rain: K0.rain * q, bolts: K0.bolts * q, ahead: K0.ahead * q }, key = [DPR, Math.round(this.m * 100), Math.round(E * 100), Math.round(this.join * 50), Math.round(V.line * 50), Math.round(K0.sky * 50), ...Object.values(PARTS).map((k) => Math.round(K0[k] * 200))].join();
    this.T = T; this.hour = E > 0.5 ? D.hourOf(T) : this.look ?? D.hour; if (key !== this._key) { this._key = key; this.pose(); this.Q = this.rings(K0); this.columns(K0, V); this.labels(K0, V); } this.pose(1);
    const g = fit(this.canvas, w, h), blow = this.air.beat(dt, D.wind.now / 3.6, D.wind.blow / 3.6); this.ground(g); g.globalCompositeOperation = "lighter"; const s = E > 0.02 ? e.at(T) : this.join > 0.02 ? e.at(e.id === "iss" ? T : D.now) : null;
    /* From the bottom up: what is under the horizon, the disc, what lies and stands on it, the sky */
    if (K.sun > 0.02) this.way(g, D.sun.path, false, "#5f7fe0", 0.4 * K.sun * lerp(1, 0.4, E)); if (K.rain > 0.02) this.rain(g, K.rain); this.disc(g, K, E); if (K.wind > 0.02) { if (D.wind.known) this.flow(g, K.wind, dt, blow); this.rose(g, K.wind); } if (K.bolts > 0.02 && D.bolts.count) this.bolts(g, K.bolts);
    if (E > 0.02 && e.id === "aurora") this.veil(g, E * this.fade, 1); if (this.join > 0.02 && e.id === "aurora") this.veil(g, this.join * 0.6, 0.6); this.crown(g, K, E); this.hand(g, E); this.heaven(g, K, V, E, s); if (K.bolts > 0.02 && D.bolts.count) this.strike(g, K.bolts); if (E > 0.02) this[`big_${e.id}`](g, s, E * this.fade, T); if (this.join > 0.02 && this[`small_${e.id}`]) this[`small_${e.id}`](g, s, this.join, T);
    g.globalCompositeOperation = "source-over"; this.say(g, E); this.leads(g, K); this.center(K0, E, s);
  }

  /* The room: the color of the sky at this hour, deep and dark, so that light can shine */
  ground(g) {
    const { w, h, cx, cy, R, back, t } = this, q = g.createRadialGradient(cx, cy - R * 0.1, R * 0.1, cx, cy, Math.hypot(w, h) * 0.56); q.addColorStop(0, back[1]); q.addColorStop(0.42, mix(back[1], back[0], 0.62)); q.addColorStop(1, back[0]); g.globalCompositeOperation = "source-over"; g.fillStyle = q; g.fillRect(0, 0, w, h); stars(g, w, h, (1 - this.day) * (1 - 0.8 * this.D.cloud) * lerp(0.5, 0.9, this.E), t, this.wide ? 130 : 70);
  }
  disc(g, K, E) {
    const { R, m } = this, { hub } = this.Q, [x, y] = this.at(12, 0); g.save(); g.beginPath(); for (let i = 0; i <= 96; i++) { const p = this.at(i / 4, 1); g[i ? "lineTo" : "moveTo"](p[0], p[1]); } g.clip(); g.translate(x, y); g.scale(1, this.sp); const q = g.createRadialGradient(0, 0, R * 0.2, 0, 0, R * 1.05); q.addColorStop(0, "rgba(110,150,255,0)"); q.addColorStop(1, rgba("#6e96ff", lerp(0.08, 0.13, m))); g.fillStyle = q; g.fillRect(-R * 1.4, -R * 1.4, R * 2.8, R * 2.8); g.restore();
    /* The horizon in the colors that the sky has at each hour */
    const width = R * 0.0115; g.lineCap = "butt"; for (const [k, v] of [[4.5, 0.16], [1, 0.95]]) for (let i = 0; i < N; i++) { const a = this.at(i / 4, 1), b = this.at((i + 1.06) / 4, 1); g.strokeStyle = rgba(this.rim[i], v * lerp(1, 0.6, E)); g.lineWidth = width * k * a[2]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    /* A mark for each quarter of an hour */
    const tick = (test, r, a, wide) => { g.strokeStyle = rgba("#ffffff", a); g.lineWidth = wide; g.beginPath(); for (let i = 0; i < N; i++) if (test(i)) { const p = this.at(i / 4, 0.976), n = this.at(i / 4, r); g.moveTo(p[0], p[1]); g.lineTo(n[0], n[1]); } g.stroke(); }; tick((i) => i % 4, 0.964, 0.26, 1); tick((i) => i % 4 === 0 && i % 12, 0.954, 0.6, 1.2); tick((i) => i % 12 === 0, 0.944, 1, 1.6);
    /* The dome: 30 and 60 degrees high */
    for (const el of [30, 60]) this.loop(g, Math.cos(el * RAD), Math.sin(el * RAD), "#9fb8ff", 0.11 * m); if (K.wind + K.rain + K.bolts > 0.1) this.loop(g, hub, 0, "#9fb8ff", 0.16 * (1 - E));
  }
  /* The way of the sun or the moon: the part above or below the horizon. What is to come is dotted. */
  way(g, list, above, c, a, width = 1.6) {
    const now = this.D.hour, runs = [[]]; for (let i = 0; i <= N * 2; i++) { const f = i / 2, j = Math.min(N - 1, Math.floor(f)), el = lerp(list[j], list[j + 1], f - j), hour = f / 4, late = hour > now, on = above ? el >= -0.4 : el <= 0.4, run = runs[runs.length - 1]; if (!on || (run.length && run.late !== late)) { if (run.length) { if (on) run.push(this.sky(hour, el)); runs.push([]); } if (!on) continue; } const l = runs[runs.length - 1]; l.late = late; l.push(this.sky(hour, el)); }
    for (const r of runs) if (r.length > 1) { if (r.late) dotted(g, r, rgba(c, a * 0.75), width, [0.1, width * 3.6]); else this.ray(g, r, c, width, a, above ? 1 : 0); }
  }
  heaven(g, K, V, E, s) {
    const { D, m, R } = this, M = D.moon, e = D.event, q = 1 - E, stand = (p, o, el, c, a) => { if (m > 0.1 && el > 2) dotted(g, [p, o], rgba(c, a * m), 1.2, [0.1, 4]); };
    if (K.sun > 0.02) {
      const a = K.sun * lerp(1, 0.25, E), P = D.sun.path.map((el, i) => (el > 0 ? [i / 4, el] : null)).filter(Boolean); if (P.length > 2) { const l = [...P.map((p) => this.sky(...p)), ...[...P].reverse().map(([o]) => this.sky(o, 0))]; g.fillStyle = rgba("#ff8f1f", 0.06 * a); g.beginPath(); l.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], p[1])); g.closePath(); g.fill(); } this.way(g, D.sun.path, true, "#ffc45e", 0.9 * a);
      const el = D.sun.height, [x, y, k] = this.sky(D.hour, el), r = this.sunR() * k, solar = e && e.id === "solar" ? this.join : 0; if (el > -0.8) { stand(this.at(D.hour, Math.cos(el * RAD)), [x, y], el, "#ffcf7a", 0.7 * a); glow(g, x, y, r * 6, "#ff9d2e", 0.55 * a * (1 - 0.6 * solar)); glow(g, x, y, r * 2.2, "#ffb648", 0.6 * a * (1 - solar)); this.solid(g, a * (1 - solar), () => disc(g, x, y, r, "#ffd45e")); if (solar > 0.02) this.bitten(g, x, y, r * 1.5, s, solar); } else { g.strokeStyle = rgba("#8fa6ff", 0.7 * a); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * 0.8, 0, TAU); g.stroke(); }
    }
    if (K.moon > 0.02 && M.way && !(e && e.id === "solar" && this.join > 0.5)) {
      const a = K.moon * lerp(1, 0.3, E), P = M.way.map((p) => [p.t, this.lune(p.az, p.el)]), c = "#dfe3ff"; this.ray(g, P.filter((p) => p[0] <= D.now).map((p) => p[1]), c, 1.3, 0.5 * a, 1); dotted(g, P.filter((p) => p[0] >= D.now).map((p) => p[1]), rgba(c, 0.5 * a), 1.4, [0.1, 5]);
      if (M.height > -0.8 && E < 0.98) { const [x, y, k] = this.lune(M.azimuth, M.height), r = this.moonR() * k, night = lerp(0.6, 1, 1 - this.day); stand(this.at(this.to(M.azimuth), Math.cos(M.height * RAD)), [x, y], M.height, "#fff0cf", 0.55 * a); glow(g, x, y, r * 3.2, "#fff0cf", 0.42 * a * night * lerp(0.4, 1, M.lit)); this.solid(g, K.moon * q * lerp(0.75, 1, night), () => { if (e && e.id === "lunar" && this.join > 0.02) shadowed(g, x, y, r, s); else bigMoon(g, x, y, r, { lit: M.lit, tilt: M.tilt, face: M.face, off: mix(this.back[1], "#59639c", 0.4), shine: 0.12 }); }); }
    }
  }
  sunR() { return this.R * lerp(0.04, 0.05, this.m); }
  moonR() { return this.R * lerp(0.062, 0.088, this.m) * lerp(0.8, 1, 1 - this.day); }

  /* Temperature: a needle of light for each quarter of an hour. Yesterday is a fine line, what it felt like a bright thread. */
  scale(v) { return lerp(0.14, 1, (v - this.lo) / (this.hi - this.lo)); }
  crown(g, K, E) {
    const { D, R, m, hour } = this, [out, from] = this.Q.temp, inn = lerp(from, Math.max(from, 0.62), E), base = lerp(inn, out - 0.02, m), long = out - inn, HIGH = Dial.HIGH, top = (i, v) => this.tip(i / 4, base, this.scale(v), long, HIGH), dim = lerp(1, 0.32, E), wide = Math.max(1.3, R * 0.0082); if (Math.max(K.temp, K.feels) < 0.02) return; this.loop(g, base, 0, "#9fb8ff", 0.3 * dim);
    if (K.temp > 0.02) {
      const a = K.temp * dim, L = []; for (let i = 0; i < N; i++) { const past = i / 4 <= D.hour, v = past ? D.temp.days[0][i] : D.ahead.list[i], c = past ? this.warm[i] : this.next[i]; if (!known(v) || (!past && K.ahead < 0.02)) continue; const p = this.at(i / 4, base); L.push({ past, c, p, q: top(i, v), k: p[2] * wide, near: clamp(1 - Math.abs(i / 4 - hour) * 1.5) }); }
      const line = ({ p, q }, from, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(lerp(p[0], q[0], from), lerp(p[1], q[1], from)); g.lineTo(q[0], q[1]); g.stroke(); }; g.lineCap = "round";
      for (const l of L) if (l.past) line(l, 0, rgba(l.c, (0.1 + 0.2 * l.near) * a), l.k * 3.1); g.save(); g.globalCompositeOperation = "source-over";
      for (const l of L) if (l.past) { line(l, 0, rgba(l.c, 0.5 * a), l.k); line(l, 0.6, rgba(mix(l.c, "#ffffff", 0.7 * l.near), a), l.k); } else { line(l, 0, rgba(l.c, 0.22 * a * K.ahead), l.k * 0.8); disc(g, l.q[0], l.q[1], l.k * 0.7, rgba(l.c, 0.9 * a * K.ahead)); } g.restore();
      this.ray(g, D.temp.days[1].map((v, i) => (known(v) ? top(i, v) : null)).filter(Boolean), "#ffffff", 1, 0.34 * a, 0);
    }
    if (K.feels > 0.02) { const P = []; D.feels.list.forEach((v, i) => { if (known(v) && i / 4 < D.hour - 0.1) P.push(top(i, v)); }); P.push(this.tip(D.hour, base, this.scale(D.feels.now), long, HIGH)); this.ray(g, P, "#ffffff", Math.max(1.5, R * 0.0048), K.feels, 1.7); const p = P[P.length - 1], c = heat(D.feels.now); glow(g, p[0], p[1], R * 0.07, c, 0.8 * K.feels); disc(g, p[0], p[1], R * 0.0125, rgba("#ffffff", K.feels)); }
  }
  /* Rain falls: inwards seen from above, down through the disc when it is tilted */
  rain(g, a) {
    const { D, R, m } = this, [out, inn] = this.Q.rain; if (out - inn < 0.004) return; const l = D.rain.list, top = Math.max(2, ...l.map((v) => v || 0)); this.loop(g, out, 0, "#58b9dc", 0.35 * a); g.lineCap = "round"; const wide = Math.max(1.3, R * 0.009);
    l.forEach((v, i) => { if (!v) return; const k = Math.sqrt(v / top), hour = (i + 0.5) / 4, p = this.at(hour, out), q = this.at(hour, out - (out - inn) * k * (1 - m), -0.2 * k * m); for (const [w, o] of [[3.4, 0.16], [1, 0.85]]) { g.strokeStyle = rgba("#52bdf0", o * a); g.lineWidth = wide * w * p[2]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } disc(g, q[0], q[1], wide * 0.8, rgba("#c9efff", a)); });
    if (D.rain.now) { const at = ((this.t * 0.9) % 1), p = this.at(D.hour, out - (out - inn) * at * (1 - m), -0.26 * at * m); disc(g, p[0], p[1], wide, rgba("#ffffff", (1 - at) * a)); }
  }
  /* Lightning: when (hour) and how far (near ones close to the middle and tall) */
  bolts(g, a) {
    const { D, R, m, t } = this, [out, inn] = this.Q.bolts, far = Math.max(12, ...D.bolts.list.map((s) => s.km)), c = "#ffd84f", at = (s, v, z) => { const r = lerp(inn, out, s.km / far) , k = clamp(1 - s.km / 30) ** 1.4; return this.at(D.hourOf(s.t), r, z * lerp(0.05, 0.26, k) * m); }; if (out - inn < 0.004) return; this.loop(g, out, 0, c, 0.2 * a, 1, [1, 5]); this.loop(g, inn, 0, c, 0.2 * a, 1, [1, 5]);
    for (const s of D.bolts.list) { const p = at(s, 0, 0), q = at(s, 0, 1); if (m > 0.05) { g.strokeStyle = rgba(c, 0.32 * a); g.lineWidth = 1.2; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } disc(g, p[0], p[1], R * 0.006, rgba(c, 0.8 * a)); }
  }
  /* The last strike lies on top of everything */
  strike(g, a) {
    const { D, R, m, t } = this, [out, inn] = this.Q.bolts, far = Math.max(12, ...D.bolts.list.map((q) => q.km)), c = "#ffd84f", at = (q) => this.at(D.hourOf(q.t), lerp(inn, out, q.km / far));
    const s = D.bolts.last, live = D.bolts.active, beat = live ? (t * 0.7) % 1 : 1, p = at(s), q = lerp(R * 0.12, R * 0.26, clamp(1 - s.km / 26)) * lerp(0.86, 1, m), foot = p[1] + q * 0.5 * (1 - m), flick = live ? 0.75 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7.3) : 0.6; glow(g, p[0], foot - q * 0.4, q * 1.3, c, 0.5 * a * flick); this.solid(g, a, () => bolt(g, p[0], foot, q, "#ffd23c")); g.save(); g.translate(p[0], p[1]); g.scale(1, this.sp); g.strokeStyle = rgba(c, (1 - beat) * 0.8 * a); g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, R * 0.16 * beat, 0, TAU); g.stroke(); g.restore();
  }
  /* The air runs over the disc in its true direction */
  flow(g, a, dt, blow) {
    const { D } = this, edge = (this.Q.temp[1] || 0.9) * lerp(1, 0.98, this.m), hub = this.Q.hub * 0.94, A = ((this.to(D.wind.from) - 12) / 24) * TAU, ux = -Math.sin(A), uy = -Math.cos(A), n = Math.round(lerp(26, 130, blow) * (this.wide ? 1 : 0.6)), long = lerp(0.07, 0.34, blow), SEG = 4, groups = Array.from({ length: SEG }, () => []); this.run = (this.run || 0) + dt * lerp(0.09, 1.1, blow);
    const put = (x, y) => { const r = Math.hypot(x, y); return this.at((Math.atan2(x, y) / TAU) * 24 + 12, r); };
    for (let i = 0; i < n; i++) { const span = 2 * edge + long, side = (hash(i * 1.3) * 2 - 1) * edge, run = ((hash(i * 2.7) * span + this.run * lerp(0.7, 1.25, hash(i * 3.9))) % span) - edge, l = long * lerp(0.6, 1.15, hash(i * 4.7)), at = (d) => [ux * d - uy * side, uy * d + ux * side]; for (let q = 0; q < SEG; q++) { const p = at(run - l * (1 - q / SEG)), o = at(run - l * (1 - (q + 1) / SEG)), r = Math.hypot(...o); if (r > edge || r < hub) continue; const f = Math.min(1, (edge - r) / 0.1, (r - hub) / 0.06), m = Math.round((q + 1) * f) - 1; if (m >= 0) groups[m].push([put(...p), put(...o)]); } }
    g.lineCap = "round"; groups.forEach((list, i) => { g.strokeStyle = rgba("#a9ecf5", a * lerp(0.1, 0.72, (i + 1) / SEG)); g.lineWidth = lerp(1.1, 1.8, blow); g.beginPath(); for (const [p, q] of list) { g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); } g.stroke(); });
  }
  /* The last 24 hours of wind: how often it came from where, and how strong it was */
  rose(g, a) {
    const { D, R } = this, [edge, inn] = this.Q.rose, out = edge - 0.055, rose = D.wind.rose, F = 7, c = this.to(D.wind.from); if (out - inn < 0.02) return; g.lineCap = "butt"; g.lineWidth = Math.max(1.3, R * 0.0085);
    if (rose) { const sum = (l) => l.reduce((x, y) => x + y, 0), top = Math.max(...rose.map(sum)); TONES.forEach((tone, j) => { g.strokeStyle = rgba(tone, 0.85 * a); g.beginPath(); rose.forEach((parts, i) => { if (sum(parts) < 0.004 || !parts[j]) return; const o = this.to(i * 22.5), before = sum(parts.slice(0, j)), r0 = lerp(inn, out, Math.sqrt(before / top)), r1 = lerp(inn, out, Math.sqrt((before + parts[j]) / top)); for (let n = 0; n < F; n++) { const v = o + (n / (F - 1) - 0.5) * 1.2, p = this.at(v, r0), q = this.at(v, r1); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); } }); g.stroke(); }); }
    if (!D.wind.known) return; const P = [this.at(c, out + 0.012), this.at(c + 0.036 / (out + 0.07) * 3.82, out + 0.08), this.at(c, out + 0.062), this.at(c - 0.036 / (out + 0.07) * 3.82, out + 0.08)], n = this.at(c, out + 0.05); glow(g, n[0], n[1], R * 0.1, "#a9ecf5", 0.6 * a); g.fillStyle = rgba("#ffffff", a); g.beginPath(); P.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], p[1])); g.closePath(); g.fill();
  }
  /* The hand is a beam, the last hours glow behind it */
  hand(g, E) {
    const { hour, Q, R } = this, from = lerp(Q.hub, 0.6, E), c = "#cfe2ff", n = 26, back = 3.2; for (let i = 0; i < n; i++) { this.patch(g, hour - back * (1 - i / n), hour - back * (1 - (i + 1.02) / n), from, 0.944, 1); g.fillStyle = rgba(c, 0.15 * ((i + 1) / n) ** 2); g.fill(); } this.ray(g, [this.at(hour, from), this.at(hour, 1)], c, Math.max(1.2, R * 0.0045), 0.95, 1.6); const p = this.at(hour, 1); glow(g, p[0], p[1], R * 0.06, "#ffffff", 0.9); disc(g, p[0], p[1], R * 0.013, "#ffffff");
  }

  /* ---- Events: they stand in the middle, and their hours light up on the clock ---- */
  arc(g, e, a, c = e.color) { const { hourOf } = this.D, from = hourOf(Math.max(e.from, e.marks.length ? e.marks[0][0] : e.start)), to = hourOf(e.marks.length ? e.marks[e.marks.length - 1][0] : e.end), n = Math.max(8, Math.round((to - from) * 6)); this.ray(g, Array.from({ length: n + 1 }, (_, i) => this.at(lerp(from, to, i / n), 1)), c === "#5b73b3" ? "#c9d6ff" : c, this.R * 0.014, a, 1.6); for (const [t] of e.marks) { const p = this.at(hourOf(t), 1); disc(g, p[0], p[1], this.R * 0.0135, rgba("#ffffff", a)); } }
  /* The middle of what one sees of the disc, near and far edge */
  hero() { const { m, R, sp, cp } = this, far = 3.6 / (3.6 + cp), near = 3.6 / (3.6 - cp); return [this.cx, this.cy + (R * sp * (near - far)) / 2, R * lerp(this.D.event.row ? 0.54 : 0.48, 0.46, m)]; }
  solid(g, a, draw) { g.save(); g.globalCompositeOperation = "source-over"; g.globalAlpha = a; draw(); g.restore(); }
  /* Small pictures of the hours of an eclipse, along the edge of the clock */
  beads(e, T) { const n = this.wide ? 7 : 5, list = e.row(n), from = this.D.hourOf(list[0]), to = this.D.hourOf(list[n - 1]), r = lerp(1.115, 1, this.m), q = Math.min(this.R * 0.052, ((to - from) / 24) * TAU * this.R / n * 0.4); return list.map((t, i) => { const p = this.at(lerp(from, to, i / (n - 1)), r, 0.17 * this.m); return [p[0], p[1], q * p[2] * (1 + 0.3 * clamp(1 - Math.abs(t - T) / ((list[1] - list[0]) * 1.1))), t]; }); }
  big_lunar(g, s, a, T) { const [x, y, r] = this.hero(), e = this.D.event, c = mix("#fff0cf", "#ff6a2c", s.dark); glow(g, x, y, r * 2.3, c, 0.5 * a); this.solid(g, a, () => { shadowed(g, x, y, r, s); for (const [px, py, q, t] of this.beads(e, T)) shadowed(g, px, py, q, e.at(t)); }); this.place(g, a * this.m, (px, py, q) => shadowed(g, px, py, q, s)); const q = g.createRadialGradient(x, y, r, x, y, r * 1.9); q.addColorStop(0, rgba("#ffd6b4", 0.6 * a)); q.addColorStop(1, rgba("#ffd6b4", 0)); g.strokeStyle = q; g.lineWidth = 1.4; g.setLineDash([2, 8]); g.beginPath(); g.arc(x + s.sx * r, y + s.sy * r, s.U * r, 0, TAU); g.stroke(); g.setLineDash([]); this.arc(g, e, a); }
  bitten(g, x, y, r, s, a) { this.solid(g, a, () => { disc(g, x, y, r * 1.015, "#0a0f26"); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x, y, r, "#ffd368"); disc(g, x + s.bx * r, y + s.by * r, s.k * r, "#0a0f26"); }); }
  big_solar(g, s, a, T) { const [x, y, r] = this.hero(), e = this.D.event; glow(g, x, y, r * 2.6, "#ffb648", 0.62 * a); this.bitten(g, x, y, r, s, a); this.solid(g, a, () => { for (const [px, py, q, t] of this.beads(e, T)) this.bitten(g, px, py, q, e.at(t), a); }); this.arc(g, e, a); }
  small_solar() {} small_lunar() {} small_super() {} small_shine() {}
  big_super(g, s, a) { const [x, y, r] = this.hero(), e = this.D.event, warm = 1 - ease(s.el / 26), R = r * 1.14; glow(g, x, y, R * 2.1, mix("#fff0cf", "#ff9a4d", warm), 0.6 * a); this.solid(g, a, () => { bigMoon(g, x, y, R, { lit: 1, face: s.face, tint: mix("#ffffff", "#ffab5e", warm) }); g.strokeStyle = "rgba(40,30,60,.6)"; g.lineWidth = 2; g.setLineDash([2, 8]); g.beginPath(); g.arc(x, y, R * e.small, 0, TAU); g.stroke(); }); this.arc(g, e, a); this.travel(g, e, s, a * this.m); }
  big_shine(g, s, a) { const [x, y, r] = this.hero(); glow(g, x, y, r * 2.1, "#bcd0ff", 0.4 * a); this.solid(g, a, () => bigMoon(g, x, y, r, { lit: Math.max(0.045, s.lit), tilt: s.tilt, face: s.face, off: mix(this.back[1], "#6f86c8", 0.45), shine: 0.5 + 0.08 * Math.sin(this.t * 0.7) })); this.place(g, a * this.m, (px, py, q) => bigMoon(g, px, py, q, { lit: Math.max(0.09, s.lit), tilt: s.tilt, face: s.face, off: "#3f4f86" })); this.arc(g, this.D.event, a); }
  place(g, a, draw) { const M = this.D.moon, S = this.dome(M.azimuth, M.height), q = this.R * 0.045; if (a < 0.02 || M.height < 0) return; this.lens(g, S, q + 5, a); this.solid(g, a, () => draw(S[0], S[1], q)); }
  /* The big one is a close look: this is where it stands in the sky, two thin lines connect them */
  lens(g, S, r, a) { const [x, y, R] = this.hero(), far = Math.hypot(S[0] - x, S[1] - y), mid = Math.atan2(S[1] - y, S[0] - x), b = this.D.event.id === "super" ? R * 1.14 : R; if (far < b + r + 14 || a < 0.02) return; const open = Math.acos(clamp((b - r) / far)); g.strokeStyle = rgba("#ffffff", 0.45 * a); g.lineWidth = 1.2; for (const o of [-1, 1]) { const q = mid + o * open; g.beginPath(); g.moveTo(x + b * Math.cos(q), y + b * Math.sin(q)); g.lineTo(S[0] + r * Math.cos(q), S[1] + r * Math.sin(q)); g.stroke(); } g.beginPath(); g.arc(S[0], S[1], r, 0, TAU); g.stroke(); }
  travel(g, e, s, a) { if (s.el < -1 || a < 0.02) return; const p = this.dome(s.az, s.el); this.lens(g, p, this.R * 0.05 + 5, a); this.solid(g, a, () => bigMoon(g, p[0], p[1], this.R * 0.05, { lit: 1, face: s.face })); glow(g, p[0], p[1], this.R * 0.16, "#fff0cf", 0.4 * a); }
  dome(az, el) { return this.sky(this.to(az), el); }
  big_pair(g, s, a) {
    const [x, y, r] = this.hero(), e = this.D.event, tone = { venus: "#fff4cf", jupiter: "#ffdfb0", mars: "#ff8a5a", saturn: "#f1d38f" }, [p, q] = e.e.planets, [P, O] = this.two(s); glow(g, x, y, r * 1.9, "#ffe3c4", 0.28 * a); this.solid(g, a, () => { g.fillStyle = mix(this.back[0], "#1a2558", 0.45); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 1.8; g.stroke(); });
    const S = this.dome(s.a.az, s.a.el), o = a * this.m; this.lens(g, S, 9, o); disc(g, S[0] - 2.4, S[1] - 1.4, 1.8, rgba("#ffffff", o)); disc(g, S[0] + 2.6, S[1] + 1.6, 1.5, rgba("#ffffff", o));
    g.save(); g.globalAlpha = a; dotted(g, [P, O], "rgba(255,255,255,.6)", 1.5, [1, 7]); spark(g, ...P, r * 0.055, tone[p], this.t); spark(g, ...O, r * 0.045, tone[q], this.t + 1); g.restore(); this.arc(g, e, a);
  }
  /* Two planets as seen through binoculars */
  two(s) { const [x, y, r] = this.hero(), dx = wrap180(s.b.az - s.a.az) * Math.cos(s.a.el * RAD), dy = s.b.el - s.a.el, z = r / 2 * 1.05 / Math.max(0.3, Math.hypot(dx, dy)); return [[x - dx * z, y + dy * z], [x + dx * z, y - dy * z]]; }
  small_pair(g, s, a) { const p = this.dome(s.a.az, s.a.el), q = this.dome(s.b.az, s.b.el), d = Math.max(1, Math.hypot(q[0] - p[0], q[1] - p[1])), k = Math.max(1, 13 / d), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; g.save(); g.globalAlpha = a; spark(g, mx + (p[0] - mx) * k, my + (p[1] - my) * k, 3.4, "#fff4cf", this.t); spark(g, mx + (q[0] - mx) * k, my + (q[1] - my) * k, 2.8, "#ffdfb0", this.t + 1); g.restore(); }
  /* Meteors come out of one point of the sky. Needles on the clock: how many an hour. */
  big_meteor(g, s, a, T, n = 26) {
    const { t, R } = this, p = this.dome(s.az, s.el), e = this.D.event; g.lineCap = "round"; g.strokeStyle = rgba("#d9d2ff", 0.8 * a); g.lineWidth = 1.5; g.beginPath(); g.arc(p[0], p[1], 7, 0, TAU); g.stroke(); if (n > 20) { g.strokeStyle = rgba("#cfd3ff", 0.1 * a); g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 18; i++) { const q = (i / 18) * TAU, c = Math.cos(q), d = Math.sin(q); g.moveTo(p[0] + c * 26, p[1] + d * 26); g.lineTo(p[0] + c * R * 2.2, p[1] + d * R * 2.2); } g.stroke(); }
    for (let i = 0; i < n; i++) { const life = lerp(2.4, 6.5, hash(i + 70)), v = (t + i * 1.37) / life, c = Math.floor(v) * 17 + i * 5, q = ((v - Math.floor(v)) * life) / lerp(0.9, 1.7, hash(i + 31)); if (q > 1) continue; const turn = hash(c) * TAU, reach = n > 20 ? 1 : 0.5, from = lerp(0.14, 0.5, hash(c + 1)) * R * reach, long = lerp(0.25, 0.6, hash(c + 2)) * R * reach, cs = Math.cos(turn), sn = Math.sin(turn), head = from + long * 1.7 * q, tail = Math.max(from * 0.9, head - long), X = p[0] + cs * head, Y = p[1] + sn * head, k = Math.sin(Math.min(1, q * 1.1) * Math.PI) * a, f = g.createLinearGradient(p[0] + cs * tail, p[1] + sn * tail, X, Y); f.addColorStop(0, "rgba(180,190,255,0)"); f.addColorStop(0.7, rgba("#b9c4ff", 0.5 * k)); f.addColorStop(1, rgba("#ffffff", k)); g.strokeStyle = f; g.lineWidth = lerp(1.4, 3, hash(c + 3)); g.beginPath(); g.moveTo(p[0] + cs * tail, p[1] + sn * tail); g.lineTo(X, Y); g.stroke(); glow(g, X, Y, 14, "#e6e9ff", 0.8 * k); }
    if (n < 20) return; const H = e.hours, top = Math.max(...H.map((q) => q.rate)); g.lineWidth = R * 0.013; for (const q of H) { const hour = this.D.hourOf(q.t), on = q.t >= e.start - 10 * MIN && q.t <= e.end + 10 * MIN, u = this.at(hour, 1.03), o = this.tip(hour, 1.03, Math.max(0.05, q.rate / top), 0.15, 0.3); g.strokeStyle = rgba(on ? "#c9c2ff" : "#8f9ad0", (on ? 0.95 : 0.4) * a); g.beginPath(); g.moveTo(u[0], u[1]); g.lineTo(o[0], o[1]); g.stroke(); } this.arc(g, e, a * 0.8, "#c9c2ff");
  }
  small_meteor(g, s, a, T) { this.big_meteor(g, s, a, T, 12); }
  /* Northern lights stand on the horizon, in the north */
  veil(g, a, size) {
    const { t, D, m } = this, s = D.event.at(this.T), tones = ["#43f59a", "#27d8b4", "#8f6bff", "#e05ad0"], n = this.wide ? 150 : 90, span = 170; g.save(); g.lineCap = "butt";
    [[0.985, 0, 1, 0, 1], [1.06, 2.2, 0.7, 1, 0.86], [1.12, 4.1, 0.55, 2, 1.12], [1.17, 5.7, 0.32, 3, 0.9]].forEach(([r, k, al, tone, tall]) => { let old = null; for (let i = 0; i <= n; i++) { const v = i / n, u = v * 7.5 + k, fold = Math.sin(u + t * 0.09) + 0.5 * Math.sin(u * 2.6 - t * 0.13), edge = ease(Math.min(v, 1 - v) * 4), band = 0.5 + 0.5 * Math.sin(u * 0.9 + t * 0.06 + k), ray = 0.62 + 0.38 * Math.sin(i * 0.9 + t * 0.5 + 3 * fold) * Math.sin(i * 0.23 - t * 0.21), power = al * band * ray * edge * a * (s.power || 1), hour = this.to(D.event.look.az + (v - 0.5) * span), p = this.at(hour, r + 0.035 * fold), l = tall * size * (0.6 + 0.35 * band + 0.2 * Math.sin(u * 3.1 + t * 0.22)), q = this.at(hour, r + 0.035 * fold + l * 0.42 * (1 - m), l * 0.72 * m); if (power > 0.02 && old) { const c = g.createLinearGradient(p[0], p[1], q[0], q[1]); c.addColorStop(0, rgba(tones[tone], 0)); c.addColorStop(0.06, rgba(tones[tone], 0.85 * power)); c.addColorStop(0.45, rgba(tones[tone], 0.3 * power)); c.addColorStop(1, rgba(tones[tone], 0)); g.strokeStyle = c; g.lineWidth = Math.hypot(p[0] - old[0], p[1] - old[1]) * 1.5 + 0.6; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } old = p; } }); g.restore();
  }
  big_aurora() {}
  big_iss(g, s, a, T, z = 1) { const e = this.D.event, pts = Array.from({ length: 49 }, (_, i) => { const p = e.way(i / 48); return this.dome(p.az, p.el); }), at = (k) => { const p = e.way(k); return this.dome(p.az, p.el); }; g.save(); g.globalAlpha = a; dotted(g, pts, "rgba(255,240,200,.8)", 2, [0.1, 7]); const n = Math.round(s.k * 48), trail = [...pts.slice(Math.max(0, n - 14), n), at(s.k)]; trail.forEach((p, i) => { if (i) this.ray(g, [trail[i - 1], p], "#ffe9a8", lerp(1, 4 * z, i / trail.length), 0.95 * (i / trail.length) ** 1.6, 1.4); }); if (s.on) { const p = at(s.k), o = at(Math.max(0, s.k - 0.02)), f = this.at(this.to(s.az), Math.cos(s.el * RAD)); if (this.m > 0.1) dotted(g, [f, p], rgba("#ffe9a8", 0.6 * this.m), 1.2, [0.1, 4]); glow(g, p[0], p[1], 56 * z, "#ffe9a8", 0.9); this.solid(g, a, () => SkyPart.station(g, p[0], p[1], 30 * z, Math.atan2(p[1] - o[1], p[0] - o[0]))); } g.restore(); }
  small_iss(g, s, a, T) { this.big_iss(g, s, a, T, 0.7); }

  /* ---- Words on the dial. Each looks for a free place once, then it moves with its point. ---- */
  labels(K, V, fixed = null) {
    const { D, W, wide, E, join, m, R } = this, M = D.moon, e = D.event, H = D.hourOf, list = [], add = (show, big, small, tone, ...at) => { if (show > 0.4) list.push({ show, at, big: plain(big), small: plain(small), tone }); return list[list.length - 1]; }, short = (l, text) => { if (l) l.short = plain(text); };
    /* Beside a point on the edge of the clock. At the back the needles of the temperature stand in front of it, so go higher there. */
    const out = (hour, r = 1, far = 15, up = 0) => () => { const p = this.at(hour, r), a = ((hour - 12) / 24) * TAU + this.yaw, s = Math.sin(a), c = Math.cos(a) * lerp(1, 0.8, m); return [p[0] + s * far, p[1] - c * 15 - (c > 0 ? c * m * R * 0.2 : 0) - up, Math.abs(s) < 0.35 ? 0.5 : s < 0 ? 1 : 0, 0.5 + c * 0.5]; }, beside = (at, r, left) => { const near = (f) => () => { const p = at(); return f(p[0], p[1], r() * p[2]); }, side = (q, y, ay) => near((x, v, d) => [x + (q ? -1 : 1) * (y ? d * 0.72 + 7 : d + 13), v + y * (d * 0.72 + 7), q, ay]), o = left ? 1 : 0, i = 1 - o; return [side(o, 0, 0.5), near((x, y, d) => [x, y - d - 10, 0.5, 1]), near((x, y, d) => [x, y + d + 10, 0.5, 0]), side(o, 1, 0), side(o, -1, 1), side(o, 1.8, 0), side(o, -1.8, 1), side(i, 0, 0.5), side(i, -1, 1), side(i, 1, 0)]; };
    if (E > 0.5) { if (e.id !== "aurora" && e.id !== "iss") { const all = e.marks.filter((q, i, l) => i === 0 || Math.abs(H(q[0]) - H(l[i - 1][0])) > 0.6), marks = [all[0], ...all.slice(1).reverse()].filter(Boolean), far = e.row ? lerp(1.2, 1, m) : e.id === "meteor" ? lerp(1.2, 1.06, m) : lerp(1.03, 1.05, m); for (const [t, n] of marks) add(E, D.clock(t), n, "#ffffff", out(H(t), far), out(H(t), far, 40), out(H(t), far, 15, 34), out(H(t), far, 15, -24)); } if (e.id === "pair") e.names.forEach((n, i) => { add(E, n, "", "#ffffff", () => { const p = this.two(e.at(this.T))[i]; return [p[0], p[1] + this.hero()[2] * 0.3, 0.5, 0.5]; }); list[list.length - 1].free = true; }); }
    else {
      const own = join > 0.4 && { lunar: 1, super: 1, shine: 1 }[e.id], hot = join > 0.4 ? `<i style="background:${e.color}"></i><b>${e.name}</b><br>${e.at(D.now).line}${e.veil ? `<br>${e.veil}` : ""}` : "", home = () => { if (list.length) list[list.length - 1].home = hot; }, lune = () => this.lune(M.azimuth, M.height), lit = W.lit(D);
      if (K.moon > 0.4 && M.height > 0 && (D.night || M.lit > 0.03)) add(K.moon, own ? e.name : M.name, own ? e.at(D.now).line : W.lit(D, wide), "#ffffff", ...beside(lune, () => this.moonR(), along(M.azimuth, D.south) < 0.5)), (own || short(list[list.length - 1], lit)), (list[list.length - 1].home = own ? hot : `<b>${M.name}</b><br>${W.lit(D, true)}`);
      if (join > 0.4 && e.id === "solar") short(add(join, e.name, e.at(D.now).line, "#ffffff", ...beside(() => this.sky(D.hour, D.sun.height), () => this.sunR() * 1.6, D.hour < 12 + this.shift)), `${Math.round(e.at(D.now).covered * 100)}%`), home();
      if (join > 0.4 && { pair: 1, meteor: 1, iss: 1 }[e.id]) { const s = e.at(D.now), q = e.id === "pair" ? s.a : e.id === "iss" ? e.way(0.5) : s, at = (d, ay) => () => { const p = this.dome(q.az, q.el); return [p[0], p[1] + d, 0.5, ay]; }; add(join, e.name, s.line, "#ffffff", at(-24, 1), at(24, 0), at(-24 - R * 0.17, 1), at(-24 - R * 0.3, 1)), (list[list.length - 1].near = 1.2), home(); }
      if (join > 0.4 && e.id === "aurora") add(join, e.name, e.at(D.now).line, "#ffffff", () => { const p = this.at(this.to(e.look.az + 30), 1.06); return [p[0] - 16, p[1] + 10, 1, 0]; }, () => { const p = this.at(this.to(e.look.az), 1.06); return [p[0], p[1] + 34, 0.5, 0]; }), home();
      if (K.sun > 0.4) for (const [t, n] of [[D.sun.rise, W.of("solar", "field_sunrise")], [D.sun.set, W.of("solar", "field_sunset")]]) if (known(t)) add(K.sun, D.clock(t), wide ? n : "", "#ffd98a", out(H(t)), out(H(t), 1, 15, 26), out(H(t), 1, 15, -30), out(H(t), 1, 40, 44));
      if (K.temp > 0.4 && m > 0.5) { const [o, inn] = this.Q.temp, base = lerp(inn, o - 0.02, m), l = D.temp.days[0].map((v, i) => [v, i]).filter((q) => known(q[0]) && q[1] / 4 <= D.hour), best = (f) => l.reduce((a, b) => (f(b[0], a[0]) ? b : a), l[0]); if (l.length > 8) for (const [v, i] of [best((a, b) => a > b), best((a, b) => a < b)]) add(K.temp, W.deg(v), "", "#ffffff", ...[[0, 8], [0, 20], [16, 0], [30, 0], [0, 32]].map(([a, d]) => () => { const f = K.feels > 0.4 ? D.feels.list[i] : null, p = this.tip(i / 4, base, this.scale(known(f) ? Math.max(v, f) : v), o - inn, Dial.HIGH), q = p[0] < this.cx ? 1 : -1; return [p[0] + q * a, p[1] - d, a ? (q > 0 ? 0 : 1) : 0.5, a ? 0.5 : 1]; })); }
    }
    for (let q = 0; q < 24; q += 3) { const o = D.at(q); if (E < 0.5 || !e.marks.some(([t]) => { const d = Math.abs(H(t) - o) % 24; return Math.min(d, 24 - d) < 0.65; })) add(1, D.half ? D.axis(q) : String(q).padStart(2, "0"), "", null, () => { const p = this.at(o, lerp(0.898, Math.cos(((o - 12) / 24) * TAU + this.yaw) > 0.3 ? 0.828 : 1.075, m)); return [p[0], p[1], 0.5, 0.5]; }); }
    if (K.wind > 0.4 && E < 0.5 && (D.wind.rose || D.wind.known)) W.of("wind", "letters").split(" ").forEach((n, i) => { const az = i * 90; add(D.wind.known && Math.abs(wrap180(az - D.wind.from)) < 24 ? 0 : K.wind, n, "", "", () => { const p = this.at(this.to(az), this.Q.rose[0] - 0.02); return [p[0], p[1], 0.5, 0.5]; }); });
    /* Taken from the start: the big thing of an event, sun and moon, the middle, the lines to the words beside the dial */
    const g = this.canvas.getContext("2d"), S = this.font(), round = ([x, y], r) => [x - r, y - r, x + r, y + r], taken = [], soft = [], line = (a, b, d = 2) => soft.push([Math.min(a[0], b[0]) - d, Math.min(a[1], b[1]) - d, Math.max(a[0], b[0]) + d, Math.max(a[1], b[1]) + d]);
    /* Better not on these, if there is another place: the needles, the wind rose, the edge of the clock */
    { const Q = this.Q, [o, inn] = Q.temp, base = lerp(inn, o - 0.02, m); for (let i = 0; i < 48; i++) { const h = i / 2, v = h <= D.hour ? D.temp.days[0][i * 2] : K.ahead > 0.4 ? D.ahead.list[i * 2] : null; if (Math.max(K.temp, K.feels) > 0.4 && known(v)) line(this.at(h, base), this.tip(h, base, this.scale(v), o - inn, Dial.HIGH)); line(this.at(h, 1), this.at(h + 0.5, 1), 4), (soft[soft.length - 1].rim = true); if (E > 0.5) continue; if (K.wind > 0.4 && D.wind.rose && i % 3 === 0) line(this.at(this.to(i * 7.5), Q.rose[1]), this.at(this.to(i * 7.5), Q.rose[0]), 3), (soft[soft.length - 1].rose = true); } if (E < 0.5 && K.moon > 0.4 && M.way) M.way.filter((p, i) => i % 3 === 0).forEach((p, i, l) => { if (i) line(this.lune(l[i - 1].az, l[i - 1].el), this.lune(p.az, p.el), 1); }); } if (E > 0.5) { if (wide) taken.push(...this.wordsOf(this.ev.querySelectorAll("p,h2,b,.now span"))); if (!["iss", "aurora", "meteor"].includes(e.id)) taken.push(round(this.hero(), this.hero()[2])); if (e.row) for (const q of this.beads(e, this.T)) taken.push(round(q, q[2])); const S = m < 0.5 ? null : e.id === "pair" ? e.at(this.T).a : e.id === "super" ? e.at(this.T) : e.id === "solar" ? null : { az: M.azimuth, el: M.height }; if (S && Dial.BIG.includes(e.id)) taken.push(round(this.dome(S.az, S.el), R * 0.05 + 6)); }
    else { if (K.moon > 0.4 && M.height > 0) taken.push(round(this.lune(M.azimuth, M.height), this.moonR())); if (K.sun > 0.4 && D.sun.height > -0.8) taken.push(round(this.sky(D.hour, D.sun.height), this.sunR() * 1.3)); taken.push(...this.blocks.map((b) => Object.assign([...b], { block: true }))); if (K.bolts > 0.4 && D.bolts.count) { const s = D.bolts.last, far = Math.max(12, ...D.bolts.list.map((q) => q.km)), p = this.at(H(s.t), lerp(this.Q.bolts[1], this.Q.bolts[0], s.km / far)), q = lerp(R * 0.12, R * 0.26, clamp(1 - s.km / 26)) * lerp(0.86, 1, m), foot = p[1] + q * 0.5 * (1 - m); taken.push([p[0] - q * 0.3, foot - q, p[0] + q * 0.5, foot]); } for (const id of Object.keys(this.starts)) { const l = K[id] > 0.4 && this.lead(id); if (l) for (let i = 0; i < 2; i++) for (let v = 0; v < 6; v++) { const [a, b] = [l[i], l[i + 1]], x0 = lerp(a[0], b[0], v / 6), x1 = lerp(a[0], b[0], (v + 1) / 6), y0 = lerp(a[1], b[1], v / 6), y1 = lerp(a[1], b[1], (v + 1) / 6); taken.push([Math.min(x0, x1), Math.min(y0, y1) - 2, Math.max(x0, x1), Math.max(y0, y1) + 2]); } } }
    { const [x, y] = this.at(12, 0, -0.025 * m), a = clamp(this.Q.hub * R * lerp(1, 0.86, m), 40, 190); if (E < 0.4 && (K.temp > 0.5 || K.feels > 0.5)) taken.push([x - a * 0.68, y - a * 0.52, x + a * 0.68, y + a * 0.52]); }
    const aside = [], away = (l) => { if (l.home) aside.push(l.home); return false; }; this.tags = list.filter((l) => { if (fixed && fixed.includes(l.home)) return away(l);
      const mark = !l.tone; g.font = `500 ${l.tone === null ? S.hour : mark ? S.hour - 1 : S.big}px ${this.family}`; let W = g.measureText(l.big).width, T = mark ? S.hour : S.big * 1.2; if (l.small) { g.font = `400 ${S.small}px ${this.family}`; W = Math.max(W, g.measureText(l.small).width); T += S.small * 1.3; } l.wide = W; l.tall = T;
      const spots = l.at.map((at, i) => { const [x, y, ax, ay] = at(), b = [x - W * ax, y - T * ay, x + W * (1 - ax), y + T * (1 - ay)], far = (n) => (l.home && n.block ? 14 : 1), hit = (n) => b[0] < n[2] + 5 && b[2] > n[0] - 5 && b[1] < n[3] + far(n) && b[3] > n[1] - far(n); return b[0] < 4 || b[2] > this.w - 4 || b[1] < 2 || b[3] > (wide ? this.h : this._low) - 2 || (!l.free && taken.some(hit)) ? null : { at, b, over: l.tone && l.at.length > 1 ? soft.filter(hit).length + i * (l.near || 0) : 0, rose: l.home ? soft.filter((n) => (n.rose || n.rim) && hit(n)).length : 0 }; }).filter(Boolean); if (!spots.length) return away(l);
      const best = spots.reduce((a, b) => (b.over + b.rose * 4 < a.over + a.rose * 4 ? b : a)); if (best.rose || (l.home && best.over > 4.8)) return away(l); taken.push(best.b); l.at = best.at; l.over = best.over; if (best.over && l.short && !l.near) { l.small = l.short; g.font = `500 ${S.big}px ${this.family}`; l.wide = g.measureText(l.big).width; g.font = `400 ${S.small}px ${this.family}`; l.wide = Math.max(l.wide, g.measureText(l.small).width); } return true;
    }); const was = this.aside._html || "", html = aside.map((q) => `<span>${q}</span>`).join(""); put(this.aside, html); this.host.classList.toggle("two", aside.length > 1); /* the words below it move */ if (was !== html && fixed === null) { this.columns(K, V); this.labels(K, V, aside); }
  }
  /* Where words of the page stand */
  inside(b, by = 0) { const { z } = this, box = this.host.getBoundingClientRect(); return [(b.left - box.left) / z - by, (b.top - box.top) / z, (b.right - box.left) / z + by, (b.bottom - box.top) / z]; }
  wordsOf(nodes) { const r = document.createRange(); return [...nodes].flatMap((n) => { r.selectNodeContents(n); return [...r.getClientRects()]; }).map((b) => this.inside(b, 4)); }
  font() { return this.wide ? { big: clamp(this.R * 0.041, 14, 18), small: clamp(this.R * 0.035, 12, 15), hour: clamp(this.R * 0.038, 13, 17) } : { big: 14, small: 12, hour: 12 }; }
  say(g) {
    const S = this.font(); g.textBaseline = "middle"; for (const l of this.tags || []) { const [x, y, ax, ay] = l.at(), num = l.tone === null || l.tone === "", x0 = x - l.wide * ax, y0 = y - l.tall * ay, near = l.tone === null; g.textAlign = ax === 0.5 ? "center" : ax === 1 ? "right" : "left"; const tx = ax === 0.5 ? x : ax === 1 ? x0 + l.wide : x0; g.globalAlpha = l.show * (l.tone === "" ? 0.75 : 1); g.fillStyle = l.tone || "#ffffff"; g.font = `500 ${near ? S.hour : num ? S.hour - 1 : S.big}px ${this.family}`; const ink = (q, a, b) => { g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = rgba(this.back[1], 0.7); g.strokeText(q, a, b); g.fillText(q, a, b); }; if (num) { ink(l.big, x, y + 0.5); continue; } ink(l.big, tx, y0 + S.big * 0.6); if (l.small) { g.fillStyle = "#dbe5f8"; g.font = `400 ${S.small}px ${this.family}`; ink(l.small, tx, y0 + S.big * 1.2 + S.small * 0.65); } } g.globalAlpha = 1;
  }

  /* ---- Words beside the dial. A thin line leads to the ring that they talk about. ---- */
  write() {
    const { D, W } = this, c = this.card._config, R = D.rain, T = D.temp, item = (k, id, big, ...more) => (big ? `<div class="item" data-k="${k}"><h3${tap(id)}>${big}</h3>${more.filter(Boolean).map((q) => `<p>${q}</p>`).join("")}</div>` : ""), C = 2 * Math.PI * 25, span = T.max - T.min > 0.05 ? W.t("today_span", { min: W.deg(T.min), max: W.deg(T.max) }) : "", near = Math.abs(T.diff) < 0.5;
    const gauge = (P) => { const tone = P.dry ? "#ffcf5a" : "#7fe3b0"; return `<div class="${P.dry ? "dry" : ""}"${tap(P.id)}><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="none" stroke="#ffffff26" stroke-width="2"/><circle cx="30" cy="30" r="25" fill="none" stroke="${tone}" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="${((C * P.wet) / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 30 30)"/><g transform="translate(30 49) scale(.36)">${P.svg}</g></svg><b>${W.num(P.wet)}%</b><span>${P.name}</span></div>`; };
    /* The biggest line of the rain is what is known about it */
    const rain = [known(R.today) && (R.today > 0.05 ? W.t("rain_total", { n: W.mm(R.today) }) : W.t("rain_none")), R.now && W.t("rate_now", { rate: W.mm(R.now, "/h") }), known(R.week) && W.t("rain_week", { n: W.mm(R.week) }), known(R.month) && W.t("rain_month", { n: W.mm(R.month), month: D.month })].filter(Boolean), storm = D.bolts.count ? W.bolts(D) : [];
    put(this.left, `<header>${c.show_header ? `${D.place ? `<h1>${D.place}</h1>` : ""}<p>${D.date}</p>` : ""}<p class="next"></p><p class="aside"></p></header><div class="mid">${known(T.diff) ? item("temp", c.temp_entity, near ? W.t("same") : W.t(T.diff > 0 ? "warmer_by" : "colder_by", { n: W.gap(T.diff) }), near ? "" : W.t("than_yesterday"), span, W.humid(D)) : item("temp", c.temp_entity, span || W.humid(D), span && W.humid(D))}${item("feels", c.globe_entity || c.feels_entity, `${W.of("temperature", "feels_like")} ${W.deg(D.feels.now)}`, W.feels(D), W.why(D))}</div><div class="item pots" data-k="plants">${D.plants.map(gauge).join("")}</div>`);
    put(this.right, `<div class="mid">${item("wind", c.wind_entity, W.speed(D.wind.now), W.force(D.wind.now), W.wind_from(D), W.gusts(D))}${item("rain", c.daily_entity || c.rate_entity, ...rain)}${item("bolts", c.strikes_entity, ...storm)}</div><div class="item days" data-k="ahead"${tap(c.weather_entity)}>${D.ahead.days.map((d) => `<div>${weatherSign(d.cond, 28)}<b>${W.deg(d.hi, 0)}</b> ${known(d.lo) ? W.deg(d.lo, 0) : ""}<span>${d.short}</span></div>`).join("")}</div>`);
    this.nextLine = this.left.querySelector(".next"); this.aside = this.left.querySelector(".aside");
  }
  columns(K, V) {
    const { D, W, E, host, wide } = this, e = D.event, q = clamp(1 - E * 2.2), dot = (c) => `<i style="background:${c}"></i>`; host.style.setProperty("--calm", q);
    /* The plants stand in the corner, as wide as the dial leaves room */
    if (wide) { const low = this.h - clamp(this.h * 0.046, 24, 50) - 96, edge = Array.from({ length: 97 }, (_, i) => this.at(i / 4, 1.03)).filter((p) => p[1] > low).reduce((a, p) => Math.min(a, p[0]), this.cx); host.style.setProperty("--free", `${Math.round(Math.max(200, edge - clamp(this.w * 0.035, 24, 56) - 4))}px`); }
    /* On a tall screen the size of the dial follows from the height of the words below it. What the labels leave over stands beside the title and never changes that height. */
    this.left.firstElementChild.style.minHeight = !wide && this.w >= 600 && this.join > 0.02 ? "88px" : "";
    put(this.nextLine, K.moon < 0.35 || E > 0.5 ? "" : e ? (V.line * K.sky > 0.5 ? `${dot(e.color)}<b>${e.name}</b><br>${e.at(D.now).line}${e.veil ? `<br>${e.veil}` : ""}` : "") : D.soon ? `${dot(D.soon.color)}${D.soon.name} ${D.soon.when}` : "");
    for (const n of host.querySelectorAll(".item")) { const k = K[n.dataset.k]; n.style.opacity = clamp((k - 0.4) / 0.6) * q; n.style.visibility = q < 0.02 ? "hidden" : ""; n.style.display = k < 0.03 ? "none" : ""; if (!wide) { n.style.maxHeight = k > 0.99 ? "" : `${Math.round(k * 170)}px`; n.style.overflow = k > 0.99 ? "" : "hidden"; } }
    /* Not enough room for the names of the plants? Then they take turns in two lines. */
    const pots = host.querySelector(".pots"); pots.classList.remove("zig"); if (K.plants > 0.4) pots.classList.toggle("zig", [...pots.querySelectorAll("span")].some((n) => n.scrollWidth > n.clientWidth));
    /* An event takes over: its words on the left, the weather in short on the right */
    this.ev.hidden = E <= 0.02; if (E > 0.02) { put(this.ev, `<div class="head"><p>${D.place && this.card._config.show_header ? `${D.place}, ` : ""}<span class="at"></span></p><h2>${e.name}</h2><p class="say"></p>${[...e.facts, e.veil].filter(Boolean).map((f) => `<p>${f}</p>`).join("")}</div><div class="now">${W.brief(D, K).map(([a, b, id]) => `<div${tap(id)}><b>${b}</b><span>${a}</span></div>`).join("")}</div>`); this.ev.style.opacity = ease((E - 0.4) / 0.6);
      /* Its lines end before the dial */
      if (wide) { const head = this.inside(this.ev.firstElementChild.getBoundingClientRect()), edge = Array.from({ length: 97 }, (_, i) => this.at(i / 4, 1.09)).filter((p) => p[1] > head[1] && p[1] < head[3] + 30).reduce((a, p) => Math.min(a, p[0]), this.cx); this.ev.style.setProperty("--line", `${Math.round(Math.max(150, edge - head[0] - 12))}px`); } }
    this.starts = {}; this.blocks = wide ? [...host.querySelectorAll(".item,header")].filter((n) => n.style.display !== "none").map((n) => this.inside(n.getBoundingClientRect())) : []; if (wide) for (const n of host.querySelectorAll(".mid .item")) { if (n.style.display === "none") continue; const head = n.firstElementChild, r = document.createRange(); r.selectNodeContents(head); const [x0, y0, x1, y1] = this.inside(r.getClientRects()[0]); this.starts[n.dataset.k] = [this.left.contains(n) ? x1 + 12 : x0 - 12, (y0 + y1) / 2]; }
    this.tell();
  }
  /* The point on the dial that a line of words talks about */
  anchor(id) {
    const { D, Q, m } = this, T = Q.temp, base = lerp(T[1], T[0] - 0.02, m), top = (o, v) => this.tip(o, base, this.scale(v), T[0] - T[1], Dial.HIGH), pick = (list, o) => { const i = Math.round(o * 4); return known(list[i]) ? list[i] : null; };
    if (id === "temp") { const o = 8.5, v = o <= D.hour ? pick(D.temp.days[0], o) : pick(D.temp.days[1], o); return v === null ? null : top(o, v); } if (id === "feels") { const o = Math.min(D.hour - 0.25, 4.5), v = o > 0.2 ? pick(D.feels.list, o) : null; return v === null ? null : top(o, v); }
    if (id === "wind") return this.at(15.4, Q.rose[0] - 0.05); if (id === "rain") return D.rain.today > 0.05 ? this.at(17.6, Q.rain[0]) : null; if (id === "bolts") return this.at(19.4, Q.bolts[0]); return null;
  }
  lead(id) { const [x, y] = this.starts[id], p = this.anchor(id); if (!p) return null; const run = Math.abs(p[0] - x), slope = Math.min(run * 0.85, Math.abs(p[1] - y) * 0.75); return [[x, y], [p[0] - Math.sign(p[0] - x) * slope, y], p]; }
  leads(g, K) {
    const tone = { temp: heat(this.D.temp.now), feels: "#ffffff", wind: "#8fe3ec", rain: "#58c4f0", bolts: "#ffd84f" }; for (const id of Object.keys(this.starts || {})) { const a = K[id] * (1 - this.E), l = a > 0.05 && this.lead(id); if (!l) continue; const c = mix(tone[id], "#ffffff", 0.25), p = l[2]; g.strokeStyle = rgba(c, 0.6 * a); g.lineWidth = 1.2; g.lineJoin = "round"; g.beginPath(); l.forEach((q, i) => g[i ? "lineTo" : "moveTo"](q[0], q[1])); g.stroke(); disc(g, p[0], p[1], 3, rgba(c, a)); g.beginPath(); g.arc(p[0], p[1], 6.5, 0, TAU); g.stroke(); }
  }
  /* The middle tells the time under the hand: now, or where the finger is */
  center(K, E, s) {
    const { D, W, m, R } = this, e = D.event, look = E > 0.4 ? null : this.look, [x, y] = this.at(12, 0, -0.025 * m), i = look === null ? null : clamp(Math.round((look / 24) * N), 0, N), t = i === null ? D.now : D.midnight + i * D.step, later = t > D.now, temp = i === null ? D.temp.now : later ? D.ahead.list[i] : D.temp.days[0][i], felt = i === null ? D.feels.now : D.feels.list[i], T = K.temp > 0.5 && known(temp) && !(later && K.ahead < 0.5), F = K.feels > 0.5 && known(felt), st = this.hub.style, name = W.of("temperature", "feels_like"), big = (h, p) => `<h2>${h}</h2>${p ? `<p>${p}</p>` : ""}`;
    const event = E < 0.4 ? "" : e.id === "meteor" ? big(W.num(s.rate), W.t("an_hour")) : e.id === "aurora" ? big(e.level, e.percent ? "" : W.t("of_nine")) : e.id === "iss" ? big(s.on ? `${Math.round(s.el)}°` : D.clock(e.start), s.on ? W.t("above") : W.of("lunar", "label_rises")) : "";
    put(this.hub, E > 0.4 ? event : `<p>${i === null ? D.time : D.clock(t)}</p>${T ? `<h2>${W.deg(temp)}</h2>` : F ? `<h2>${W.deg(felt)}</h2>` : ""}${F ? `<p>${T ? `${name} <b>${W.deg(felt)}</b>` : name}</p>` : later && T ? `<p>${W.t("tip_forecast")}</p>` : ""}`); st.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; st.fontSize = `${clamp(this.Q.hub * R * lerp(1, 0.86, m), 40, 190) / 100}px`; st.opacity = E > 0.4 ? ease((E - 0.4) / 0.6) : 1 - E * 2.5; this.hub.classList.toggle("only", !(T || F) && E < 0.4);
    if (E > 0.02) { const at = this.ev.querySelector(".at"), say = this.ev.querySelector(".say"); if (at) { put(at, e.live || !this.free ? (this.card._config.show_header ? D.time : "") : `${D.dayOf(this.T)}, ${D.clock(this.T)}`); put(say, (this.free ? s : e.at(D.now)).line); } }
  }
}
/* Events that get a big picture in the middle, and how high the needles stand when the dial is tilted */
Dial.BIG = ["lunar", "solar", "super", "shine", "pair"];
Dial.HIGH = 0.22;
Dial.CSS = `
  .stage{font-size:clamp(14px,1.02*var(--vw),17px);line-height:1.42}.stage canvas{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:pan-y;cursor:crosshair}.stage p,.stage span{color:#dbe5f8}.item p{text-wrap:balance}
  .sway{animation:sway 4.6s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg)}}.quiet .sway{animation:none}
  .hub{position:absolute;left:0;top:0;pointer-events:none;text-align:center;white-space:nowrap;line-height:1.15}.hub p{font-size:max(12px,16em)}.stage .hub h2{font-size:66em;font-weight:300;letter-spacing:-.05em;line-height:1.04;margin:0 0 0 .05em}.hub b{font-weight:500;color:#fff}.stage .hub.only p{font-size:46em;font-weight:300;letter-spacing:-.03em;color:#fff}
  header{opacity:var(--calm,1)}.side{position:absolute;top:0;bottom:0;width:var(--col);display:flex;flex-direction:column;padding:clamp(24px,4.6*var(--vh),50px) 0;pointer-events:none}.side [data-e],.ev [data-e]{pointer-events:auto}.left{left:clamp(24px,3.5*var(--vw),56px)}.right{right:clamp(24px,3.5*var(--vw),56px)}
  .mid{margin:auto 0;display:grid;gap:clamp(22px,5*var(--vh),54px)}
  .stage h1{font-size:1.7em;font-weight:400;letter-spacing:-.02em;line-height:1.2}.stage h3{font-size:clamp(21px,1.75*var(--vw),32px);font-weight:300;letter-spacing:-.02em;line-height:1.2;margin:0 0 .12em;text-wrap:balance}
  .next,.aside{margin-top:.6em!important}.next:empty,.aside:empty{display:none}.aside span{display:block}.aside span+span{margin-top:.6em}.next b,.aside b{font-weight:500;color:#fff}.next i,.aside i{display:inline-block;width:.62em;height:.62em;border-radius:50%;margin-right:.5em}
  .pots{display:flex;gap:clamp(5px,.7*var(--vw),14px);width:min(clamp(312px,25*var(--vw),420px),var(--free,420px))}.pots>div{flex:1 1 0;max-width:96px;text-align:center;font-size:clamp(12px,.85*var(--vw),14px);line-height:1.25}.pots svg{display:block;width:100%;height:auto;margin-bottom:4px}.pots b{display:block;font-size:15px;font-weight:500}.pots span{display:block;overflow:hidden;text-overflow:ellipsis}.pots .dry b{color:#ffcf5a}
  .zig span{position:relative;left:50%;width:max-content;max-width:210%;transform:translateX(-50%)}.zig>div:nth-child(2n) span{margin-top:1.25em}
  .days{display:flex;justify-content:space-between;gap:8px;font-size:14px;line-height:1.35;white-space:nowrap}.days b{font-weight:500}.days span{display:block}.slim .days b{display:block}
  .ev{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none}.ev .head{position:absolute;left:clamp(24px,3.5*var(--vw),56px);top:clamp(24px,4.6*var(--vh),50px);width:min(29%,460px)}.stage .ev h2{font-size:clamp(38px,4.3*var(--vw),78px);line-height:1.02;font-weight:300;letter-spacing:-.04em;margin:.14em 0 .26em -.04em;text-wrap:balance}.stage .ev .say{font-size:1.24em;font-weight:500;color:#fff;margin-bottom:.35em}.ev .head p{max-width:var(--line,none);text-wrap:balance}
  .ev .now{position:absolute;right:clamp(24px,3.5*var(--vw),56px);bottom:clamp(24px,4.6*var(--vh),50px);display:grid;gap:12px;text-align:right;font-size:14px;line-height:1.3}.ev .now b{display:block;font-weight:400;font-size:20px}
  .cols{display:contents}.tall .cols{position:absolute;left:0;right:0;top:var(--dial);display:grid;grid-template-columns:1fr 1fr;gap:0 28px;padding:8px 20px 0;align-items:start}.tall .side{display:contents}.tall header{position:relative;grid-area:1/1/2/3;margin-bottom:20px}.tall .aside{position:absolute;left:calc(50% + 14px);right:0;top:0;margin:0!important}.phone.two .aside{position:static;margin-top:.6em!important}.tall .left .mid{grid-area:2/1}.tall .right .mid{grid-area:2/2}.tall .pots{grid-area:3/1;width:auto}.tall .days{grid-area:3/2;align-self:center}.tall .mid{gap:20px;margin:0 0 20px}.stage.tall h3{font-size:22px}.stage.tall h1{font-size:22px}
  .tall .item[data-k]:not(.pots):not(.days){padding-left:14px;border-left:2px solid var(--tone,#fff)}[data-k=temp]{--tone:#ff9d5c}[data-k=wind]{--tone:#8fe3ec}[data-k=rain]{--tone:#58c4f0}[data-k=bolts]{--tone:#ffd84f}
  .tall .ev{top:var(--dial);bottom:auto;display:grid;grid-template-columns:1fr 1fr;gap:20px 28px;padding:4px 20px 0}.tall .ev .head,.tall .ev .now{position:static;width:auto}.tall .ev .head p{max-width:none}
  .narrow{font-size:14px}.narrow .cols{gap:0 20px}.narrow .aside{left:calc(50% + 10px)}.phone .pots{grid-area:3/1/4/3;margin-bottom:24px}.phone .days{grid-area:4/1/5/3}.narrow .days div{flex:1 1 0;text-align:center}.narrow .days svg{margin:0 auto 3px}
  .narrow .ev{grid-template-columns:1fr}.stage.narrow .ev h2{font-size:34px}.narrow .ev .now{grid-template-columns:1fr 1fr;text-align:left}
`;

class MaiHaDialCard extends Dashboard {}
MaiHaDialCard.Scene = Dial;
MaiHaDialCard.LOOKS = { view: ["front", "tilt"], events: ["full", "join", "line"] };
MaiHaDialCard.spec = specOf("dial", "mai-ha-dial-card", MaiHaDialCard.LOOKS, { view: "tilt" });
register(MaiHaDialCard, { findSensors: findAll });
}
}

})();
