import { configureStore } from "@reduxjs/toolkit";
import { getallcasesSlice } from "./slice/dashboard backend/case folder/getallcases";
import { getonecaseSlice } from "./slice/dashboard backend/case folder/getonecase";
import { loginslice } from "./slice/pages/login";
import { creatingcaseSlice } from "./slice/dashboard backend/case folder/Newcase";
import { updatecaseSlice } from "./slice/dashboard backend/case folder/Updatecase";
import { removingcaseSlice } from "./slice/dashboard backend/case folder/removecase";
import { retorecaseSlice } from "./slice/dashboard backend/case folder/restorecase";
import { trashcaseSlice } from "./slice/dashboard backend/case folder/Trashcase";
import { getallcrimeSlice } from "./slice/dashboard backend/Crime folder/Getallcrime";
import { getonecrimeSlice } from "./slice/dashboard backend/Crime folder/Getonecrime";
import { creatingcrimeSlice } from "./slice/dashboard backend/Crime folder/Newcrime";
import { updatecrimeSlice } from "./slice/dashboard backend/Crime folder/Updatecrime";
import { removingcrimeSlice } from "./slice/dashboard backend/Crime folder/removecrime";
import { retorecrimeSlice } from "./slice/dashboard backend/Crime folder/restorecrime";
import { trashcrimeSlice } from "./slice/dashboard backend/Crime folder/Trashcrime";
import { creatingdetentionSlice } from "./slice/dashboard backend/Detention Folder/createdetnetion";
import { getalldetentionSlice } from "./slice/dashboard backend/Detention Folder/Getalldetentions";
import { getonedetentionSlice } from "./slice/dashboard backend/Detention Folder/Getonedetention";
import { updatedetentionSlice } from "./slice/dashboard backend/Detention Folder/Updatedetention";
import { removingdetentionSlice } from "./slice/dashboard backend/Detention Folder/removedetention";
import { restoringdetentionSlice } from "./slice/dashboard backend/Detention Folder/restoredetention";
import { trashdetentionSlice } from "./slice/dashboard backend/Detention Folder/trashdetention";
import { getallreportSlice } from "./slice/dashboard backend/Report folder/Getallreports";
import { getonereportSlice } from "./slice/dashboard backend/Report folder/getonereport";
import { creatingreportSlice } from "./slice/dashboard backend/Report folder/createreport";
import { updatereportSlice } from "./slice/dashboard backend/Report folder/updatereport";
import { removingreportSlice } from "./slice/dashboard backend/Report folder/removereport";
import { restorereportSlice } from "./slice/dashboard backend/Report folder/restorereport";
import { trashreportSlice } from "./slice/dashboard backend/Report folder/trashreport";
import { countsSlice } from "./slice/dashboard backend/counts";
import userDetailSlice from "./slice/pages/userinfo";
import { getallofficersSlice } from "./slice/dashboard backend/Officer folder/Getallofficers";
import { creatingofficerSlice } from "./slice/dashboard backend/Officer folder/newofficer";
import { updateofficerSlice } from "./slice/dashboard backend/Officer folder/updateofficer";
import { removingofficerSlice } from "./slice/dashboard backend/Officer folder/removeofficer";
import { trashofficerSlice } from "./slice/dashboard backend/Officer folder/Trashofficers";
import { retoreofficerSlice } from "./slice/dashboard backend/Officer folder/restoreofficer";
import { getoneofficerSlice } from "./slice/dashboard backend/Officer folder/getoneofficer";











export const store = configureStore({
    reducer : {
        // login
        loginpage: loginslice.reducer,
        counts: countsSlice.reducer,
        userinfo: userDetailSlice.reducer,


        // cases
       getallcase: getallcasesSlice.reducer,
       getonecase: getonecaseSlice.reducer,
       createcase: creatingcaseSlice .reducer,
       updatecase: updatecaseSlice.reducer,
       removecase: removingcaseSlice.reducer,
       restorecase: retorecaseSlice.reducer,
       trashcase: trashcaseSlice.reducer,


    //    crimes
    getallcrime: getallcrimeSlice.reducer,
    getonecrime: getonecrimeSlice.reducer,
    createcrime:creatingcrimeSlice.reducer,
    updatecrime:  updatecrimeSlice.reducer,
    removecrime: removingcrimeSlice.reducer,
    restorecrime: retorecrimeSlice.reducer,
    trashcrime: trashcrimeSlice.reducer,

    // detention
    getalldetention:  getalldetentionSlice.reducer,
    getonedetention:  getonedetentionSlice.reducer,
    createdetention: creatingdetentionSlice.reducer,
    updatedetention:  updatedetentionSlice.reducer,
    removedetention:  removingdetentionSlice.reducer,
    restoredetention: restoringdetentionSlice.reducer,
    trashdetention: trashdetentionSlice .reducer,


    // reports
    getallreports: getallreportSlice.reducer,
    getonereport: getonereportSlice.reducer,
    createreport: creatingreportSlice.reducer,
    updatereport:   updatereportSlice.reducer,
    removereport: removingreportSlice.reducer,
    restorereport:  restorereportSlice .reducer,
    trashreport: trashreportSlice.reducer,

       //    Officer
    getallofficers : getallofficersSlice.reducer,
    newofficer :  creatingofficerSlice.reducer,
    updateofficer : updateofficerSlice.reducer,
    removingofficer :  removingofficerSlice .reducer,
    trashofficers : trashofficerSlice.reducer,
    restoreofficer : retoreofficerSlice.reducer,
    getoneofficer :  getoneofficerSlice .reducer,

    usercrendtials: userDetailSlice.reducer



    }
})
export type RootState = ReturnType<typeof store.getState>; // useSelector
export type AppDispatch = typeof store.dispatch; // useDispatch