const STORAGE_KEY = 'pair_cents_room_v1';

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
      }
      fallbackCopy(text);
      return Promise.resolve();
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
    }

    /* ================= VERIFIED IRASUTOYA.COM TRANSPARENT PNG ASSETS ================= */
    const IRA = {
      sofa: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhM3YxI5TaHc9lGg0WY6QlTLi2BlCaBBH5SS08dGeCzZ0FzoVzqjFDmOW-8rbTCLIJiUW9DbvM9SUcLheKu7YIYeNDghYYExOvxdNG2lO3xg2u6bLifjz6EQ_Fz-rNLhcSThImBTwzxkYB-/s800/kagu_sofa.png',
      bed: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIM6T9TDOABk07xBUqu_xfFycL4osB9ygEKpw7485Mk0BUNOiIX2wc3bhzEGNHD1rOkTN42FKLD90GmEsXfhLBOtJMubdK1qT7c8AcKLHpNJula5_9KWkbmWFhLaVaPGrHCz-1jnDdPw7Q/s800/kagu_bed.png',
      cushion: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjDJDVnlXtySRuiK6h7J4rMg2dgh5N0Iv_FsEf7s2KDMoF90be5g7dvNjjFiubNEML-h6PhfKsY_Iv07atQTJiy3-xzQXHv8q8EFthu-vvarQxjpCY_XH9IyEQnGIB0y59A9736ZtaS-wF2/s800/kagu_cushion.png',
      tableWood: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipK4pYdM7_Yb5MJ4ifXCmWOPnU97nn9YJwParr6z5XcUb2HjhitdN6-KN26LRNsmYGd3jtItTCjCdgJ5dSc86gQZNGFCQvap1VSlov59oAkTkDHxC_gd93vw2WDAM9axO0DmSSwFAPqbLk/s400/table_syoumen_wood.png',
      deskChair: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxljVWPrYiONqKXpPHTP29RtvmShfn9-TNlVoIGYD8eSI-EjVGQNi_xz2iCnikddW7bzakKAHh3KF7THtQEJ4fVJOOAuHEefcC2uyRmF2MunjByPxIJNvk5J-ClcF3mmOTRoYtoWeQt2Oz/s800/kagu_desk_chair.png',
      chairOffice: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTEtL7fHewNn-gWjb1xEy_bCvjWjB-twplZNYRCMGLZwzs0eenJ5Nplm32z8hiAOcpJxkEYzI43FLAiBfJ6767-cxveAHw0Iunmw4gUMXVnx2ovMECCzKMTI2XD0KqZIU4qD9Qkw7uXgEr/s800/chair_officechair.png',
      chest: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjk4NTfIrTlSX-rqnJuIkvO2l5byL6prwqRs1YThpplg5s-eb8gqQ6Cdye7Vw7J6ztogybPmWRzG5t2zsvmpkXKmjB-14aW4zIwv-QEBJ-b3JYPPDX2KzVKfdZXFSdp7pcpehdFR71l8eNV/s800/kagu_shunou.png',
      bookshelf: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhc2s7b3UoM0fTZYBw92QqTiuEVBA9WrjWtnwseYmsIcQeI9TyNKAu7VJ5Hic9NA3w_zxYem-XUJCt5I8QXXcIa6GrE5DyG5qPGKaqaXvMuPUIZ834qJfUxrggmTsie9G1f0e00g4ssqes/w1200-h630-p-k-no-nu/book_hondana_syodana.png',
      lampFloor: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjY8e5Awiwoouj3r3Kq1g_A64CNYrEL__OhrCpfJ4kNj7Ci_677dg93wo8QSPiQeWpmo6-vefZeR5c08tUwr0PUKNdivfCIEl9fERmZnHrhT50VDv5KZoxK07sBSFB7TWngopeK7BFrLRI/s800/kagu_floor_lamp.png',
      lampDesk: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj3CJs5h_31Y-rmGE0Vyhm-ehYpyKYmvYsIaF_enJOhloGOYZcmKqqttULPqZe1xhXpztjzju2wvv_LbnQ5WEYvkyLBPMR6rcDlqFizQq4N8B9GoTg4yE5fXzwR8mfRNMy8auc35lhssV1y/s800/kaden_stand+(1).png',
      tea: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBDhQJx667QxpwIu4QPK2Y-fPfaE-JTVFwk_UKixeaD1H-rpY656pGdDbzZ8B4HFryTRzKgSr8BObhijexlbEHf674Agxbl53jHFgtG7tV0DKvdGdAsIcO_ss_DR-ljeppzYr9Lmj0wXw/s1600/cafe_tea.png',
      cake: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjNXU57yjYCpUt3_gRlGJUyLUqegJhk6puWXE6kb4E8Y14GNrAh8DGkfDAGaOZnm8wmqs95OLxwXYTj1WPddiP2TCk0dUjUS-FySSj4tMWoGgifU4EjO2fAzoN8OpD4CzYkMoNdXPblIzIQ/s800/sweets_shortcake.png',
      pancake: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjPbBO_8bypsmUtswSZX5M0964LVeZavcRUwxwkIzPSuBb8LVsq5UNse8zy1_n5lP0lnbBt0rBe6ffcd1ximw-307j1JYzU5IOkyIBHrsknUrBkxKg-A5Je23QKktSMopxULNczo4NCgUIv/w1200-h630-p-k-no-nu/sweets_pancake.png',
      cookie: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEga2MR-l2GyTnkgGAMRVWlw68d2NR_Ou8pPaJebb4WUiSX77ZQ_HPTZkH7PIbL8XVbjvzZq3PgmGlKUaWCBoiwEwY2HRMw9Dqna3pdVT2OK8rwSOvp7C6F6Hiuk04IjD5ALot_jFw_skO0w/s800/sweets_cookie.png',
      cactus: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjomrukNANHjGrxT1FeF-y0BPJZfkFJeF6K_ojpx8QuCKrA6irNppEdt5vVSn6ob6cL6QALOXh-ZtNtP4MKz6N8g_bT1vS0iLMc5Nz77WcSbfXnAVajXDH-1Zue8JUt0Yngso2Gd8aPfvoU/s1600/plant_saboten1.png',
      tv: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCLUxz63Mqb8nGUfUHeBmj9Tij2-mAdsySMw0Ly9OGlAjt9wcvZybiRbELKBM2S6pSPRfb6yaD41X5yJ6T3ju2ntx9AjIoUCif9OmFYfQacw2k_HqrW0oV_vqDOMvZ5Lg8OMYJVKZ6XI7S/s800/kaden_tv_wide.png',
      clock: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjaabDKJeJzQkGWQW0evXyrS_Ovc024TBJKxadeCe7SPYqGN31fqGakYo7wQZN5lATtQDvy_UMi4ThiqIlWhA9eOwo_6Msnp3efL1dMh01yg5otgyaLqEgnb28w6zZ5eqXhQeff8j2Y38NY/s800/kakedokei.png',
      curtain: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbVMgK-oDMRF5QaLILC8PfrxzBxfiltNy-Jx6VlD8XrYouMIta31TSMbRW1Bx_8RCi_vcga-6FGrmaPLd3poTIE8PiNuohPtfONtkFQcIe48wFaOXkYdlnrDoCM0R2yJbrJGc8DV0SgMG4/s800/curtain_pink.png',
      bear: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEheduQjyFpWC1EaFVGjZ9EP-GIWI4qdCb8KPMGLune7BsVAff-xA_FDRZRPHfjXTx3yllWARMthTcSjEpJz78GoL8_mygfOOCyU3ekb8CVIVsbNknArADaYV0fbOSwIQFsgwJyVU2KJltiw/s400/nuigurumi_bear.png',
      guitar: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjK16GsAq85QLIKqMjWP00p2b3dbgOfL8hbdz33-tYoitm8oYF-C96A0wVOM0qjA0StGuOyFbNFCE_OoYbvOLW-EjsBSyuhw5NaZBXTf3QMvQnfWpk7RQaw0m86YCk-Ee_0d1OXmQLkMvqd/s1600/music_acostic_guitar.png',
      piggy: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCC1SlWaYikwCmoV7cDhhBuKO_YRD44l82P8rui9HpIFTPz3fKbSXlnpgl1GVsyiEAW4lB13HtFqKYFgBCP1QTn-neW2cCJ4VaifjOwu_NrB3lkRHAM0nbG8tzTY9pw84DMNKNlzlXkm8/s1600/money_chokinbako.png',
      cat: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgh9T8iIULZyWTH12dBhJiLlqWJ5jHe9DVdEZ72cJJuA7ru5B5lpJew5VvqmbF_KbYdxABcMxh9YcNr7vUL3CRZpW75EMkPGjowjOaK8R7ivS0eJje_nYNTB2H2eBZTIGf5jsz3MtBHPWo/s800/pet_cat_kedukuroi.png',
      shiba: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhjKld93ujSJ-vKCx8FIpy1nGimFgtoWpToBiPLl5aZVW9_W-Eig0bmpD8mpbTKIrw4NfKnhzHqIQE4KA6kReMfm-NjlMG8GPnzrVbBaMGdyEcb-U_vev81rtg0CWCDjU2orYSwrGpHsFoZ/s800/dog_shibainu_black.png',
      rabbit: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1CS-oBw0jH1r20CnTnJeQ9mnnlqLWoflL8S5DNKW7ccIgZrFgYI36A3BuLBFJncnp8a2VLya8ixKrWMa8XeE_G4cM4hD0tIUVkh4Ewh1GjAM12RN366YtSjTJevwnxLdur_F9WtB3uWWS/s800/eto_remake_usagi.png',
      penguin: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhBohIVB1DSIumfV3ft3dvPqmjTqpesB7uHZGxAL3kCWqwzzS74M0MUuk6J_PMDLIjh9N2uOvP-vttfHyPiNZBPN41yx3iOZ24PyligpHirPRDCa13zoboyb84smEOnH77WlY0dpZ4ob64a/s800/yumekawa_animal_penguin.png',
      fridge: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXDB0OwtW5YJRvHJXgL4MKpczsrjWzQ_NkD2AyxiFbjWWJI7M5Y7ybdt_ton0zPvE_3hOBMJ-4syuxy8SIEpSPrK-CEci95n0NmVFgW2TTMPw2uZXSwUWb8KOqsGfLOGSC5oLpYc66hhjY/s800/kaden_reizouko.png',
      piano: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjBi30ZBC63HlnZvbHLpyhlsZR4_OT9AbXoc88jC8MD9PZxksHi1z8tF958io57K6ZRXMpndVr55EhcUT9VflITvB5Q6xKXVqdoKkFCfHp3ARN0L_hLuxDz25FjCrr_e7z4x3LG-dLSmZB4/s800/piano_upright.png',
      alarmClock: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhA4UEfm6Cx6p3gXvmXJmIXpyg4Q17Srp236eXclzsV0t3nF555KVwPiFiLqriZLAps043OpkYf4PGcoZ5gcGecfmVjs8i7Um9Eb-SpzO-4tGjkDHKH-yRsH9I55stPe3dBHq-isHWASObF/s800/mezamashidokei.png',
      globe: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJ6w4RCGKDBgbLZmsmxzzgIp2Afepfo9X1DPjZyHGW3eIC7R8Nadybgi1BCUI0HIG8Nf-s-IJnZ-YZq3-nAASPb2t6jKyE6C1SnCGvxdTkPi9rjIlEiFrA5TtNRkjDoqog0B4JWlombLv8/s800/earth_chikyugi_africa_europe.png',
      mikeneko: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhV_9VVY4GNDYiey0u0kXaVNsZv1osidupR6XbJICZmfLDJaS9P1Cs0w8q4ugGaDzNO9K6YGraMSPsQPj0ol22QbMH90_dOQB9cGIvPgN0q2BMNx-RP_9l-t6P6ZecyxWiaj1FHti1jc36r/s800/cat_mikeneko2.png',
      carpet: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEid8MOnlbUOCvQOLJQnbeoe2Tx1DmlyBTA3OuXV-kt6-aqUf5HB8f3DP_PUkkryZDhKs4VZZsA7H8PVsutBVkVL21u56l7KL5kAhUaMK2HUMZ_1hn5SM73VuknN0kMzOXJrMiyi91QspQNy/s800/kagu_carpet.png',
      chandelier: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi43_Ha-3pCLBgWS5ISuwwNfPb7usb4Kl2nf-JByqEmCEALTu0gn8BU4G0RIMSC-f9pm7ffJwlUEi2LI8w_7euwYLbaUhlbKHsHJjEVkuYTgAYOmuOmq2PO60_1BMg81yHPXJ5VqO1ZhS2n/s1600/light_chandelier.png',
      microwave: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4C9ol5y1_N47oUeNzOjTjwMnuFvaaHN6DVKh_q_yc11ToRxFIDTkXAo8gLm1Ttx7asN9_duSw8uBW_xgKsvmcITmh5ivmiEo4ABZ92XswUs3ifMuVXQGgO_FquH3rmap6QgP0hobv4Erl/s800/cooking_microwave.png',
      ovenToaster: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0r6KkNSrRlGI1IftFXQXmqbJVcZi-4vElMaIEGjOutEH727Q5eTrVTAL6BODyFN4MDwmQzlnejummxpaI86noc9t0tojchZR0EYoaUP0dcbbKt_bDPiSsPXNDy1OFABa4AjkbZubEjFQ/s800/oven_toaster.png',
      popToaster: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlCmvEiASdodWchH9jQE01CbqXyToiPPp4GCcNftk-pvyF8JQYJUN3I1GST0OakVgGfbyQSdrxMmEVriqoS9xkNsRaCtufqkq3SUEgJOp4C55fQttIi5Jvo054Cl9_NrJebQEngCZjFomF/s800/cooking_toaster.png',
      riceCooker: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4XFJayl3AbWSoMqg3Kw-JXjaBqrFTyRSwIfiy9BED6Y9WDk0IMMMq7UFehl0Mc3cIbOg5wgALaQGhosl6ZSMJnS0Itro6IycB78fW7kb7-m5WcAXfjqdozgdMC458utbtGdlMCleQl-76/s800/cooking_suihanki.png',
      fan: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEillaF_wm4WTRX6DAcsIrsc7TQCL3ljBqj52-MufnXLWYx30wdYde7H-YDkiAyHr2pnL5VQ1vxSRgQWhGh9xRE9o6NSqW1NKNSaym9IfHFD9bSrB9e-i6ZqlqoUiQM-yE9wPqUxm02AcFrT/s400/kaden_senpuki.png',
      robotVac: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjuBbmnumeERY2xWxyk7ygODVhNQXtJ7fIG19oEkXAEg_iY5DOqIqj1STG5390x_SNFLoIwFilXXtlkd3ZGiYzS9AiShJ1jpnMDa2vWaZcI6jKeRYpQNGDfwvfdFwKMrWEUfOMGIBgONG2q/s800/robot_soujiki.png',
      washer: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvfx9QffVvFxYPNdvEIHsEH2c3WQtJLogZgkmQdXu0wWNznCwuOVK7rSBZRaXSAcOfaimnU29mMW9GaU_LSrV2eaWK0-1hFIt8U7nVZOJ_L9d6eHBzpcDoos-PlQLm77_nbL3gVG3jIyI/s400/kaden_sentakuki.png',
      humidifier: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjab-oLZu2yuDjldXrUycmR3Rn2Ibqs8rUZfW859yxz27Mm2PzL_vzgLlV5BdyXihkuywNpgPwuXP4SXig2pK47Lt1i-bSw1bVHNi3aCJryCPDUrRT-Uyunvtex9S2gNlCeDut5q8emFS0q/s800/kaden_kashitsuki.png',
      miniHumidifier: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEho1XVPoK7KSX5LoT6wf54CtCXM1mNg5f9P13Cbg80y3Jn7hDSaREh9w1EZZ95HM6kaKgEixHVQfrvD1jF0F97Ej15yMwjfbZkPUGg7lRcYIsyvDzrJTXsyPZipCHqpnS0cVPK_XI0Ve5Dq/s800/kaden_kashitsuki_petbottle.png',
      laptop: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVwtcm6w6jkP7oKc8HjVX1JYsw33jEQ_UY1zO0vnU3dYgLxDYxoC1xBLALMI4QylVb0xC2suKEuScAjE_pDA2P1E-vpRDgKgyhUur9ohoNYpf4dG1-cdeBoE9dK5HnYMl4CTAlbtNwfjz7/s800/kaden_laptop.png',
      headphone: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh6f5NfNWf7nQ8wkPjPtixFFAblxs4fXwwiSuNpRk7y6la0Ow2n2crhvwIX1Mz6w4Q3fs4ZEdmx-OM3udtiRn_iOjEBlkd0UTc9zjNQt9s3QsyGaz9aVjowKNE23-BLahZTlH-K0_VTbAI/s400/head_phone.png',
      trashcan: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-AjUPJ7DsnvobJJlpZGxg1S9Q0XZpO7NsO8ZYLogM60uahshZZmH27KNtmL0W86RYylrXyp8E98haGqYOtrrWBCgfGgfWaezhV8F9-yP5ub0qjOLUJutq3e9ueTf2hEzffEu6eJqhIuau/s1600/bunbougu_gomibako.png',
      fridgeOpen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglbsA53jw83Zwlaj4yVKIFeOvSgsUqSqUf4GQCtVNYBA0__CnnXoLNkOMuJ3CG_m664f2-wNhJqX4YqkGWTwNoT7vTPvq3j_7eLLKmTmOBnExq9oCeC3mGsz08Mb2zlQQBTOeVA6Es4nUa/s800/kaden_reizouko_open.png',
      cupcake: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAFjjl7TmjP7cEUiNjgMkC2ODTJvasCiRHO21ehv9khmCcmmUmWfzBxqm8aRTJ9WHvuaqLserX0cexzGkWugn-FOcdVXqmG4n07KnhzSl9EAq6ubS1HRlAVJdjAPv5Xyo3hh6vHqB0ig/s800/sweets_cupcake.png',
      melonSoda: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiefb7d-jdtBgP0uxnZWAWlZl7vHplpO658k5RAJ10tQmQ9fMmK3Mvb-CYlW96pK6XOHVZpFdMm2CWp_BH_iWmuw0Vsj7zC73JavB_COaaOEsNVxK6v3AldDmZaaiY1IOvdVio6vwTf7-U/s800/drink_melonsoda.png',
      mugCup: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgSgOkZbP1J1A0YQrFdOYyAu3IVUzr7gTOxUqJTbvTFK7HG6kSEm3WsCyJ83Z7yDuueR2JZ2pFs6SlJYVQt6qMd-M_6dbuJqgI226j9lcaewgHc-oFIowbziSd9vXoHbFExejAccEk9SNeF/s800/syokki_mug_cup.png',
      vase: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjASEa1TwsOQLABXKETMxAq2sCgNNoYUHW0InhnrhwMWP_AvnH2sNsqlt7K5RjzAv_SWM7JiS11mPdRwgRNPuRDXzC0ZQmCa011DEXOyOk0bXRXCwnBjI86EJsaXBxAJ4WPa4cSCbYbmXBC/s800/flower_kabin.png',
      tulip: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidgp2cVhwKi-GeGoXubVtXg8zuMmtrDCD5CyWGeeovZZn4sbSBvSoe4tTVtuAauZsPcLlwVokcAxA4KaLjPoLAysKQ9b6l48TlJSAxBGN8qO22uRFMtmKXNCdFUXiNicOtDmb_or89lwzJ/s800/flower_tulip.png',
      xmasTree: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBmVlZFlKJn-YOAGDD-pUkbK3c8-MavSSrP_gDRWQbSEVufDRrMu1jJvgH8DavgWrZnOSkSBY5nPG4PH0bPZWLXG_JnkLw1iMjYWyZEgfLJUM_pamPVp6hlPD1FcO80EPepbsmGv4jZBk/s800/christmas_tree.png',
      birdcage: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjn9QCxcx76QlcAtVAcwsmrPlV566kcCnCpPviNdTpd3VxiN3eg_47q4OJEZ1Cx9puT4IgKO1_OTTnO2Mc_Z6P9j1jQojHCY3ePHt1iUXDl8X3DTHAZO7vp3cjZT88x8SRPHrpXgajeBWSq/s800/torikago_kara.png',
      toypoodle: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwRJwaOqo7SoJQwKIneEYhb20B84z1WopH6qaLvWO4so8w0x8wAkLF2-rcb8DBeW_jpU64wzuz2-54R1nFdFwuh-sDGxq_BjQhobl6mQKTtC41IL4TybRMeKqKQ26vzs1p5BBwAn1emoxp/s800/dog_toypoodle_brown.png',
      corgi: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEMzuqR9JOVK6az453_lifBpdDpgvWdvC35kPWDWePZGGATT4D_kI1sPj5mv6aQBSFzpinnde_NqcD__5Z-RsffVK4lNiPULgyUE4QE3d05q7YCaW3S0igeGZCdJqCcnDKDsk9N_43K1xv/s800/dog_corgi.png',
      pomeranian: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjhQpKByLbfMma4rEsxRDuVVMz2rYnq3GrItEVvCsrUUN-7-H_zleZHM3rLUg0UMu6tRzvd71KglfieuLNE7wSNvHHckOAo_ufhDuGlBtlOSZDl7rTT_w8r_KUK9VerqQGEqlD-wcdnx74Q/s800/dog_pomeranian.png',
      owl: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbSl6Qkl1YN1A3oyc5kQNuwJB0BG9bV7wHZYU1AyrHewUsthLH0nnTVD2924uzk2t632JbekYA4rP3DMgkmkS_e9ETfG_U5JNe6dLMLZbtFjvc3aBrwh_1eQwWbGAeKMER7A5X62k2_DH7/s800/animal_fukurou.png',
      soccerBall: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrFgr4mMdCQri6Jn6ITKB2CJ93Zh89Llj01seHWUBD5FNU4rYPQK533_VpY1ngpwqwyWTmZpWSkqEI2uxPQ7W89ft1YpOPciNfVI7evNEY_r1SVGYVWr5sSHTqgzo7PiPOSRN3X7m4Pl59/s800/soccer_ball.png',
      icecream: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhwoA-W8kJnui9ywcFv8SIYbicO9o25sRlPwxPwNBg-ntjFpKuQBuEi1upCrfRD20pBDFt07Krj_htxCikjFXaO8a6gbnWT1OQZJhAiriOnDYO9h_8s6u3XNxUoA9BmW9n2m4oWlaWCcPo/s800/icecream10_chocolate.png',
      omurice: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhg5nDb_mCwhuyWtSDadS6fFWmUKskJCha5EifBMoq68cjQDZ11qrrEbRvUApAUlslPxUMNSshjnXqQpSZz1SBgwWdBTD7-i4tCsU39fQukZDMjRHmB8V5UgTak5uhbV-RwF37CIRnRt9Ex/s800/food_omurice.png',
      frypan: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFIVDDYuLzd9P-Te4zg7x9dPadTEUCMTBZmXriCB1jr9YHLoJ6NjiZNVKTB1ig25QNmY6TuLkM4hpEVv1dkQ0yPjbYQPcUyD4oObDObklgGdErhLcbMUOd9ZijVscgbKB7gzMEnEuG-YY/s800/cooking_frypan.png',
      violin: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzd050xx_xZsbZRe1zTtLL3D1xJhJN2idH4EnhAu8Ne3lwmJ7i7e1lwydLzAYYLXxqCJ_j-J2sJEc6jfM-_pTVGHi6DgdnACNkivFasOC92fh_IdL8R1T7k9Hlh9ELVFvXimDWO-d9bBe5/s1600/music_violin.png',
      trumpet: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYxdAEJeFg0p39h4S0vLO7TFdlyjsXifjXobl2j5tKAFgONpY_Md2j0eDn8cBGjbOPga2U0SKOGPyw1dLnYPvB4mUenpKgVW6G87ObOy2SPhDlw0mSPMUXUO78LKB1QzKh1khR2BNsUraN/s1600/music_trumpet.png',
      drumset: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqumEFI-dzYLdN7OGgI07Ezq-WCXOnex-CSxJwgnN-jc7iKIXN0dBsQM5B2qzvJsXYw7s14W6hWwrrohp0JgYlTM25LIUJxVfaE0Mqg_pIUx8euLVYLMAZ0VcSZ1Ohd51MIPKtFXUgYXqN/s1600/drumset.png',
      kabutomushi: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhR3gEmM6gJHtC54KbezAG-DoZsOhd-Gy2dxXyYGrNb4CCiFtdnkiK0X_Du5SFRQ6f_dxIdL6lAj15W0J-z-kFeTUZB2jR3FAuZhVQNA5YqyYWBs1Mm8XPzhORW7nBWT2iAq6fCQEjwIj6s/s800/mushi_kabutomushi.png',
      tent: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhKOOQRmc4rNfoKZYd8tDn72eJuPtYOsXvGnCTL_TDfMBUOWewoT6DVEBKReNJY6zStAMepYU8jOjw78fo0gLlm8UxPzv2s-v1BUC9-JP-6RTeNtnwM2z65U7rO_6NuerxSbHmEPEW_saBa/s800/camp_tent.png',
      treasure: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh-WtA4Ir6DMRsMKn3noodRz6VUVi2_V0M06vApmwndCqbIJhhl4U9YbcNYMawrwmB8zFNsiThjo4eR1P925SHWqsgxzC8CtDiF11uegh222Bzj1mdf1wXXlw57hi2xsPFtn6u4qlYp7T2n/s800/kaizoku_takarabako.png',
      trophy: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg558RsUmm_4LquAn8UfQB95rVZoewn96t-YAAv87Iud90Zue34dmYiwKZ-Y4c4M-GSgeqgH_Z6JC5Yt0PCik8RuA1UuebgZyK2B0WiUq8ZG2tsUziV_HVzPMhVa8om92yLGQqqi5CFtbQ/s800/undoukai_trophy_gold.png',
      presentBox: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0evgMM9Ax4RyinjeIOCA_6vVsgFmQwyEfuEnm95a3uv6gWN5QSVb3SS9wqYOHB3sAeno92N_vdS_C160UL8ILjIxe4naoHSsey4dbxtAkLcyeGz7c-e3dDY91nB-9JXbSGyGehDgJuRQq/s800/present_box.png',
      balloon: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj64oikTJZ4wRpM8bxd_jFZwpYutxg94tCvhExaYLcpYY84UqBHrIG2f-irgn5S2T23LN351VJgvj8ZkmXJ33oRl0AxD5P6ppkUkHeOPSMXKRqLCuXFjTuVQGrwAEMZauz7VPgUyYLeduZa/s800/balloon02_yellow.png',
      daruma: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgH1LucscmkCxyo3-HysZhGA8BvRKwfhOUqGqEgVb4UcFSLHcqSLZ-rtPoZp83-3955eBk_9DOXmMes-X0lXGibCVCcXoyNZXunxbUUbwXvKjSMhB51oIMm_vHNt1il1TG33BlrRS4cS5aa/s200/daruma3_yellow.png',
      snowman: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5p7fMIFLzf34rKo28yjYN9Ruc1Nqbgpc1KU2243i4lbUS9OzV6ySdkAqfpOiRETNnDp92us_XiL8Zu2kT3UAjVeMatQUXGp0UhUuFwXDlPlDpm-xga6ezmZ7xGKc4OOWSO7jCQyPlpnY/s800/christmas_snowman.png',
      gachaMachine: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiA9oZIa94RWLeH8WVKe6g10__VWdjDBBN2iIL3AxxMPRRmgAzMszD8etOHHZPibikgju9pNpU54Vab6WEPrpTxWkS0iehMID593TOXsghhhnJ-m_suciJvRZ1TA3FPd5AN5dWVgUoSGu4D/s800/gachagacha.png',
      dino: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcKSEHQqWOlsSsmzCywbWik8J26JLMi3HaklQA6_MKsUIIt09DdkIVDUhEnVFG8hzMRPUEy2rIkgTLoMWp6F6P4sSYPlbuSyEJ7glK6u-vkGYjAS6VyO3TB7ilhqPcgQkF9mZKzb28ZEI/s1600/Triceratops.png',
      monitorTv: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5ID9UpHr05bO8K8i0HwMQ9q_2b06Xro13lxAcO1-ysLHvItI9MOaNHBTon1J-WBVgnMyXcL0beZshv0AhVaUvF-LKcJO58txXA559dgX-lIOangwixkYJC246y4bxr-p-F4mQQNn0XJJO/s1600/display_monitor_tv.png'
    };

    const FURNITURE_CATALOG = [
      // Wallpapers
      { id: 'wall_cream', cat: 'wall', name: 'クリーム壁紙', rarity: 'N', css: 'wall-cream-stripe', emoji: '🖼️' },
      { id: 'wall_mint', cat: 'wall', name: 'ミントドット壁紙', rarity: 'R', css: 'wall-mint-dot', emoji: '🌿' },
      { id: 'wall_sakura', cat: 'wall', name: 'さくらチェック壁紙', rarity: 'SR', css: 'wall-sakura-check', emoji: '🌸' },
      { id: 'wall_star', cat: 'wall', name: 'よぞらスター壁紙', rarity: 'SSR', css: 'wall-starry-night', emoji: '🌙' },
      { id: 'wall_brick', cat: 'wall', name: 'カフェレンガ壁紙', rarity: 'R', css: 'wall-cafe-brick', emoji: '🧱' },
      { id: 'wall_lavender', cat: 'wall', name: 'ラベンダー壁紙', rarity: 'R', css: 'wall-lavender', emoji: '💜' },
      { id: 'wall_sky', cat: 'wall', name: 'あおぞら壁紙', rarity: 'SR', css: 'wall-sky-cloud', emoji: '☁️' },
      // Floors
      { id: 'floor_wood', cat: 'floor', name: 'ナチュラル木床', rarity: 'N', css: 'floor-wood', emoji: '🪵' },
      { id: 'floor_honey', cat: 'floor', name: 'ハニータイル床', rarity: 'R', css: 'floor-honey-tile', emoji: '🍯' },
      { id: 'floor_pink', cat: 'floor', name: 'ピンクドットラグ', rarity: 'SR', css: 'floor-pink-rug', emoji: '🩷' },
      { id: 'floor_mint', cat: 'floor', name: '北欧ミント床', rarity: 'R', css: 'floor-nordic-mint', emoji: '💠' },
      { id: 'floor_checker', cat: 'floor', name: 'レトロチェック床', rarity: 'SR', css: 'floor-checker', emoji: '🏁' },
      { id: 'floor_tatami', cat: 'floor', name: '和モダンたたみ床', rarity: 'R', css: 'floor-tatami', emoji: '🍵' },
      // Sofas & Beds
      { id: 'sofa_cream', cat: 'sofa', name: 'クリームソファ', rarity: 'N', w: 92, img: IRA.sofa, emoji: '🛋️' },
      { id: 'bed_wood', cat: 'sofa', name: '木製ダブルベッド', rarity: 'SR', w: 96, img: IRA.bed, emoji: '🛏️' },
      { id: 'cushion_white', cat: 'sofa', name: 'ふわふわクッション', rarity: 'N', w: 46, img: IRA.cushion, emoji: '☁️' },
      // Tables, Chairs & Storage
      { id: 'table_wood', cat: 'table', name: '木のテーブル', rarity: 'N', w: 76, img: IRA.tableWood, emoji: '🪑' },
      { id: 'desk_chair', cat: 'table', name: '机と赤いイス', rarity: 'R', w: 80, img: IRA.deskChair, emoji: '📚' },
      { id: 'chair_office', cat: 'table', name: '勉強チェア', rarity: 'R', w: 58, img: IRA.chairOffice, emoji: '💺' },
      { id: 'chest_drawer', cat: 'table', name: 'タンス＆収納', rarity: 'R', w: 72, img: IRA.chest, emoji: '🗄️' },
      { id: 'bookshelf', cat: 'table', name: '大きな本棚', rarity: 'SR', w: 74, img: IRA.bookshelf, emoji: '📖' },
      // Lamps
      { id: 'lamp_floor', cat: 'lamp', name: 'フロアランプ', rarity: 'R', w: 62, img: IRA.lampFloor, emoji: '💡' },
      { id: 'lamp_desk', cat: 'lamp', name: 'オレンジ電気スタンド', rarity: 'N', w: 50, img: IRA.lampDesk, emoji: '🛋️' },
      { id: 'lamp_chandelier', cat: 'lamp', name: 'キラキラシャンデリア', rarity: 'SSR', w: 72, img: IRA.chandelier, emoji: '✨' },
      // Tableware & Cafe
      { id: 'dish_tea', cat: 'dish', name: 'おしゃれ紅茶セット', rarity: 'N', w: 44, img: IRA.tea, emoji: '☕' },
      { id: 'dish_cake', cat: 'dish', name: 'ショートケーキ', rarity: 'R', w: 42, img: IRA.cake, emoji: '🍰' },
      { id: 'dish_pancake', cat: 'dish', name: '3段パンケーキ', rarity: 'R', w: 46, img: IRA.pancake, emoji: '🥞' },
      { id: 'dish_cookie', cat: 'dish', name: '焼きたてクッキー', rarity: 'N', w: 42, img: IRA.cookie, emoji: '🍪' },
      // Plants & Decor
      { id: 'plant_cactus', cat: 'decor', name: '鉢植えサボテン', rarity: 'N', w: 52, img: IRA.cactus, emoji: '🌵' },
      { id: 'decor_tv', cat: 'decor', name: 'ワイドテレビ', rarity: 'SR', w: 76, img: IRA.tv, emoji: '📺' },
      { id: 'decor_clock', cat: 'decor', name: 'シンプルな掛け時計', rarity: 'N', w: 42, img: IRA.clock, emoji: '🕒' },
      { id: 'decor_curtain', cat: 'decor', name: 'ピンクのカーテン窓', rarity: 'SR', w: 76, img: IRA.curtain, emoji: '🪟' },
      { id: 'decor_bear', cat: 'decor', name: 'くまのぬいぐるみ', rarity: 'R', w: 52, img: IRA.bear, emoji: '🧸' },
      { id: 'decor_guitar', cat: 'decor', name: 'アコギ', rarity: 'SR', w: 56, img: IRA.guitar, emoji: '🎸' },
      { id: 'decor_piggy', cat: 'decor', name: 'ぶたの貯金箱', rarity: 'N', w: 44, img: IRA.piggy, emoji: '🐷' },
      { id: 'decor_fridge', cat: 'decor', name: 'しろい冷蔵庫', rarity: 'R', w: 66, img: IRA.fridge, emoji: '🧊' },
      { id: 'decor_piano', cat: 'decor', name: 'アップライトピアノ', rarity: 'SSR', w: 80, img: IRA.piano, emoji: '🎹' },
      { id: 'decor_alarm', cat: 'decor', name: 'めざまし時計', rarity: 'N', w: 40, img: IRA.alarmClock, emoji: '⏰' },
      { id: 'decor_globe', cat: 'decor', name: 'ちきゅうぎ', rarity: 'R', w: 48, img: IRA.globe, emoji: '🌍' },
      { id: 'decor_carpet', cat: 'decor', name: 'みどりのラグマット', rarity: 'N', w: 88, img: IRA.carpet, emoji: '🟩' },
      // Pets
      { id: 'pet_cat', cat: 'pet', name: '毛づくろいネコ', rarity: 'SSR', w: 56, img: IRA.cat, emoji: '🐱' },
      { id: 'pet_shiba', cat: 'pet', name: '黒しば犬', rarity: 'SSR', w: 56, img: IRA.shiba, emoji: '🐶' },
      { id: 'pet_rabbit', cat: 'pet', name: 'しろウサギ', rarity: 'SR', w: 52, img: IRA.rabbit, emoji: '🐰' },
      { id: 'pet_penguin', cat: 'pet', name: 'ゆめかわペンギン', rarity: 'SSR', w: 54, img: IRA.penguin, emoji: '🐧' },
      { id: 'pet_mikeneko', cat: 'pet', name: 'おすわり三毛猫', rarity: 'SSR', w: 54, img: IRA.mikeneko, emoji: '🐈' },
      // +7 Wallpapers
      { id: 'wall_peach', cat: 'wall', name: 'ピーチボーダー壁紙', rarity: 'N', css: 'wall-peach', emoji: '🍑' },
      { id: 'wall_lemon', cat: 'wall', name: 'レモンドット壁紙', rarity: 'N', css: 'wall-lemon', emoji: '🍋' },
      { id: 'wall_forest', cat: 'wall', name: 'もりのボタニカル壁', rarity: 'R', css: 'wall-forest', emoji: '🌲' },
      { id: 'wall_denim', cat: 'wall', name: 'デニムスタイル壁紙', rarity: 'R', css: 'wall-denim', emoji: '👖' },
      { id: 'wall_cork', cat: 'wall', name: 'コルクボード壁紙', rarity: 'R', css: 'wall-cork', emoji: '📌' },
      { id: 'wall_sunset', cat: 'wall', name: 'ゆうやけグラデ壁紙', rarity: 'SR', css: 'wall-sunset', emoji: '🌇' },
      { id: 'wall_pastel', cat: 'wall', name: 'ゆめかわパステル壁', rarity: 'SSR', css: 'wall-pastel', emoji: '🌈' },
      // +6 Floors
      { id: 'floor_marble', cat: 'floor', name: '大理石ホワイト床', rarity: 'SR', css: 'floor-marble', emoji: '🏛️' },
      { id: 'floor_grass', cat: 'floor', name: 'ふかふか芝生ラグ', rarity: 'R', css: 'floor-grass', emoji: '🌱' },
      { id: 'floor_darkwood', cat: 'floor', name: 'ダークウッド床', rarity: 'R', css: 'floor-darkwood', emoji: '🤎' },
      { id: 'floor_terracotta', cat: 'floor', name: 'テラコッタタイル床', rarity: 'R', css: 'floor-terracotta', emoji: '🧱' },
      { id: 'floor_star_rug', cat: 'floor', name: 'よぞら星柄ラグ', rarity: 'SSR', css: 'floor-star-rug', emoji: '⭐' },
      { id: 'floor_cream_rug', cat: 'floor', name: 'クリームふわふわ床', rarity: 'N', css: 'floor-cream-rug', emoji: '☁️' },
      // +13 Appliances & Tech (decor/table)
      { id: 'app_microwave', cat: 'decor', name: 'くろい電子レンジ', rarity: 'N', w: 58, img: IRA.microwave, emoji: '📻' },
      { id: 'app_oventoaster', cat: 'decor', name: 'オーブントースター', rarity: 'N', w: 56, img: IRA.ovenToaster, emoji: '🍞' },
      { id: 'app_poptoaster', cat: 'decor', name: 'パン焼きトースター', rarity: 'R', w: 50, img: IRA.popToaster, emoji: '🥪' },
      { id: 'app_ricecooker', cat: 'decor', name: 'ほかほか炊飯器', rarity: 'N', w: 52, img: IRA.riceCooker, emoji: '🍚' },
      { id: 'app_fan', cat: 'decor', name: 'リボン扇風機', rarity: 'N', w: 58, img: IRA.fan, emoji: '🌀' },
      { id: 'app_robotvac', cat: 'decor', name: 'お掃除ロボット', rarity: 'SR', w: 52, img: IRA.robotVac, emoji: '🤖' },
      { id: 'app_washer', cat: 'decor', name: 'しろい洗濯機', rarity: 'N', w: 62, img: IRA.washer, emoji: '🧺' },
      { id: 'app_humidifier', cat: 'decor', name: 'ピンク加湿器', rarity: 'R', w: 50, img: IRA.humidifier, emoji: '💨' },
      { id: 'app_minihum', cat: 'decor', name: 'ミニ加湿器', rarity: 'N', w: 46, img: IRA.miniHumidifier, emoji: '💧' },
      { id: 'app_laptop', cat: 'table', name: 'ノートパソコン', rarity: 'R', w: 58, img: IRA.laptop, emoji: '💻' },
      { id: 'app_headphone', cat: 'decor', name: '音楽ヘッドホン', rarity: 'R', w: 44, img: IRA.headphone, emoji: '🎧' },
      { id: 'app_trashcan', cat: 'decor', name: 'くずかご', rarity: 'N', w: 44, img: IRA.trashcan, emoji: '🗑️' },
      { id: 'app_fridge_open', cat: 'decor', name: 'おいしい冷蔵庫', rarity: 'SR', w: 68, img: IRA.fridgeOpen, emoji: '🧊' },
      // +8 Cafe, Dishes & Sweets
      { id: 'dish_cupcake', cat: 'dish', name: 'いちごカップケーキ', rarity: 'R', w: 42, img: IRA.cupcake, emoji: '🧁' },
      { id: 'dish_melonsoda', cat: 'dish', name: 'クリームソーダ', rarity: 'SR', w: 46, img: IRA.melonSoda, emoji: '🍈' },
      { id: 'dish_mug', cat: 'dish', name: 'しろいマグカップ', rarity: 'N', w: 40, img: IRA.mugCup, emoji: '☕' },
      { id: 'dish_icecream', cat: 'dish', name: 'チョコアイス', rarity: 'R', w: 44, img: IRA.icecream, emoji: '🍦' },
      { id: 'dish_omurice', cat: 'dish', name: 'ふわとろオムライス', rarity: 'R', w: 52, img: IRA.omurice, emoji: '🍳' },
      { id: 'dish_frypan', cat: 'dish', name: 'くろいフライパン', rarity: 'N', w: 50, img: IRA.frypan, emoji: '🍳' },
      // +13 Room Decor, Plants & Music
      { id: 'decor_vase', cat: 'decor', name: 'おしゃれ花瓶', rarity: 'N', w: 44, img: IRA.vase, emoji: '🏺' },
      { id: 'decor_tulip', cat: 'decor', name: 'ピンクチューリップ', rarity: 'N', w: 46, img: IRA.tulip, emoji: '🌷' },
      { id: 'decor_xmastree', cat: 'decor', name: 'クリスマスツリー', rarity: 'SSR', w: 74, img: IRA.xmasTree, emoji: '🎄' },
      { id: 'decor_birdcage', cat: 'decor', name: 'アンティーク鳥かご', rarity: 'R', w: 54, img: IRA.birdcage, emoji: '🐦' },
      { id: 'decor_soccer', cat: 'decor', name: 'サッカーボール', rarity: 'N', w: 42, img: IRA.soccerBall, emoji: '⚽' },
      { id: 'decor_violin', cat: 'decor', name: 'クラシックバイオリン', rarity: 'SR', w: 56, img: IRA.violin, emoji: '🎻' },
      { id: 'decor_trumpet', cat: 'decor', name: '金のトランペット', rarity: 'R', w: 52, img: IRA.trumpet, emoji: '🎺' },
      { id: 'decor_drumset', cat: 'decor', name: 'ドラムセット', rarity: 'SSR', w: 80, img: IRA.drumset, emoji: '🥁' },
      { id: 'decor_tent', cat: 'sofa', name: 'おうちテント', rarity: 'SR', w: 84, img: IRA.tent, emoji: '⛺' },
      { id: 'decor_treasure', cat: 'decor', name: 'ひみつの宝箱', rarity: 'SSR', w: 58, img: IRA.treasure, emoji: '💰' },
      { id: 'decor_trophy', cat: 'decor', name: '金メダル・トロフィー', rarity: 'SR', w: 50, img: IRA.trophy, emoji: '🏆' },
      { id: 'decor_present', cat: 'decor', name: 'リボンプレゼント箱', rarity: 'R', w: 48, img: IRA.presentBox, emoji: '🎁' },
      { id: 'decor_balloon', cat: 'decor', name: 'ふわふわ風船', rarity: 'N', w: 48, img: IRA.balloon, emoji: '🎈' },
      { id: 'decor_daruma', cat: 'decor', name: 'きいろいダルマ', rarity: 'R', w: 44, img: IRA.daruma, emoji: '🎎' },
      { id: 'decor_snowman', cat: 'decor', name: 'マフラー雪だるま', rarity: 'SR', w: 56, img: IRA.snowman, emoji: '⛄' },
      { id: 'decor_gacha', cat: 'decor', name: 'ミニガチャマシン', rarity: 'SSR', w: 62, img: IRA.gachaMachine, emoji: '🎰' },
      { id: 'decor_monitor', cat: 'decor', name: '風景モニターTV', rarity: 'SR', w: 72, img: IRA.monitorTv, emoji: '🖥️' },
      // +6 Pets & Creatures
      { id: 'pet_poodle', cat: 'pet', name: 'ふわふわトイプードル', rarity: 'SR', w: 56, img: IRA.toypoodle, emoji: '🐩' },
      { id: 'pet_corgi', cat: 'pet', name: 'もふもふコーギー', rarity: 'SR', w: 58, img: IRA.corgi, emoji: '🐕' },
      { id: 'pet_pome', cat: 'pet', name: 'まるまるポメラニアン', rarity: 'SSR', w: 54, img: IRA.pomeranian, emoji: '🐶' },
      { id: 'pet_owl', cat: 'pet', name: 'ねむりフクロウ', rarity: 'SSR', w: 54, img: IRA.owl, emoji: '🦉' },
      { id: 'pet_kabuto', cat: 'pet', name: 'かぶとむし', rarity: 'R', w: 48, img: IRA.kabutomushi, emoji: '🪲' },
      { id: 'pet_dino', cat: 'pet', name: 'トリケラフィギュア', rarity: 'SSR', w: 64, img: IRA.dino, emoji: '🦕' }
    ];

    const CAT_TABS = [
      { id: 'all', label: 'すべて' },
      { id: 'wall', label: '壁紙' },
      { id: 'floor', label: '床' },
      { id: 'sofa', label: 'ソファ・ベッド' },
      { id: 'table', label: '机・収納' },
      { id: 'lamp', label: '灯り' },
      { id: 'dish', label: '食器' },
      { id: 'decor', label: '植物・雑貨' },
      { id: 'pet', label: 'ペット' }
    ];

    const LEDGER_CATS = {
      'スイーツ・カフェ': { icon: '🧋', color: '#F472B6' },
      '推し活・グッズ': { icon: '🎀', color: '#A855F7' },
      '文具・雑貨': { icon: '🖊️', color: '#38BDF8' },
      'ゲーム・課金': { icon: '🎮', color: '#6366F1' },
      '本・マンガ': { icon: '📚', color: '#10B981' },
      'お小遣い・臨時': { icon: '💴', color: '#14B8A6' },
      'その他': { icon: '🛍️', color: '#94A3B8' }
    };

    const FRIENDS_HOMES = [
      {
        id: 'fr_miyu',
        name: 'ミユのおうち',
        tag: 'さくらカフェ＆ねこ部屋',
        avatar: '🌸',
        likes: 18,
        liked: false,
        wall: 'wall_sakura',
        floor: 'floor_pink',
        items: [
          { uid: 'f1', itemId: 'decor_curtain', x: 50, y: 27, flip: false },
          { uid: 'f2', itemId: 'decor_clock', x: 18, y: 24, flip: false },
          { uid: 'f3', itemId: 'sofa_cream', x: 29, y: 63, flip: false },
          { uid: 'f4', itemId: 'table_wood', x: 67, y: 71, flip: false },
          { uid: 'f5', itemId: 'dish_cake', x: 67, y: 58, flip: false },
          { uid: 'f6', itemId: 'pet_cat', x: 25, y: 81, flip: false },
          { uid: 'f7', itemId: 'decor_bear', x: 86, y: 68, flip: false }
        ],
        tradeOffer: 'pet_cat',
        tradeWant: 'dish_tea',
        tradeNote: '紅茶セット探してるよ！ネコちゃんと交換しよ🐾',
        guestbook: [{ who: 'サクラ', msg: 'カーテンとケーキかわいすぎ！' }]
      },
      {
        id: 'fr_ren',
        name: 'レンのおうち',
        tag: 'よぞら音楽＆ゲーム部屋',
        avatar: '🌙',
        likes: 14,
        liked: false,
        wall: 'wall_star',
        floor: 'floor_wood',
        items: [
          { uid: 'r1', itemId: 'bookshelf', x: 17, y: 46, flip: false },
          { uid: 'r2', itemId: 'decor_tv', x: 78, y: 57, flip: false },
          { uid: 'r3', itemId: 'decor_guitar', x: 46, y: 52, flip: false },
          { uid: 'r4', itemId: 'lamp_floor', x: 88, y: 44, flip: false },
          { uid: 'r5', itemId: 'pet_shiba', x: 30, y: 78, flip: false }
        ],
        tradeOffer: 'decor_tv',
        tradeWant: 'plant_cactus',
        tradeNote: 'サボテン欲しい！ワイドテレビ余ってるよ📺',
        guestbook: [{ who: 'カイト', msg: 'ギターと夜空の壁紙かっこいい！' }]
      },
      {
        id: 'fr_aoi',
        name: 'アオイのおうち',
        tag: 'ミント北欧カフェ部屋',
        avatar: '🌿',
        likes: 22,
        liked: false,
        wall: 'wall_mint',
        floor: 'floor_mint',
        items: [
          { uid: 'a1', itemId: 'desk_chair', x: 26, y: 58, flip: false },
          { uid: 'a2', itemId: 'lamp_desk', x: 18, y: 43, flip: false },
          { uid: 'a3', itemId: 'table_wood', x: 68, y: 68, flip: false },
          { uid: 'a4', itemId: 'dish_pancake', x: 68, y: 55, flip: false },
          { uid: 'a5', itemId: 'pet_penguin', x: 46, y: 78, flip: false }
        ],
        tradeOffer: 'pet_penguin',
        tradeWant: 'sofa_cream',
        tradeNote: 'ペンギンだぶった！クリームソファと交換できる？',
        guestbook: [{ who: 'ミユ', msg: 'パンケーキおいしそう🥞' }]
      }
    ];

    const INITIAL_STATE = {
      activeTab: 'home', // First page = Allowance & Accounting Overview!
      parentManaged: false, // Optional parent lock setting
      dictEnabled: true, // Long-press English dictionary popover
      learnedWords: [],
      mode: 'child', // 'child' | 'parent'
      parentPin: '1234',
      rewardsSubTab: 'gacha', // 'gacha' | 'chores'
      user: {
        name: 'ユイ',
        roomName: 'ユイの造景マイルーム',
        monthlyBudget: 3500,
        balance: 2480,
        points: 120,
        tickets: 100,
        streakDays: 3,
        loggedInToday: false,
        totalLogs: 5
      },
      chores: [
        { id: 'ch1', title: 'お皿あらい', reward: 50, unit: 'pt', status: 'available' },
        { id: 'ch2', title: 'お部屋のかたづけ', reward: 100, unit: 'yen', status: 'pending' },
        { id: 'ch3', title: 'お風呂そうじ', reward: 80, unit: 'pt', status: 'available' },
        { id: 'ch4', title: '洗濯物をたたむ', reward: 50, unit: 'yen', status: 'approved' }
      ],
      room: {
        wall: 'wall_cream',
        floor: 'floor_wood',
        placed: [
          { uid: 'p1', itemId: 'decor_clock', x: 20, y: 24, flip: false, scale: 1 },
          { uid: 'p2', itemId: 'sofa_cream', x: 30, y: 62, flip: false, scale: 1 },
          { uid: 'p3', itemId: 'table_wood', x: 67, y: 70, flip: false, scale: 1 },
          { uid: 'p4', itemId: 'dish_tea', x: 67, y: 57, flip: false, scale: 1 },
          { uid: 'p5', itemId: 'plant_cactus', x: 87, y: 62, flip: false, scale: 1 },
          { uid: 'p6', itemId: 'pet_rabbit', x: 44, y: 80, flip: false, scale: 1 }
        ]
      },
      inventory: {
        wall_cream: 1,
        wall_mint: 1,
        floor_wood: 1,
        floor_honey: 1,
        sofa_cream: 2,
        table_wood: 1,
        dish_tea: 2,
        plant_cactus: 2,
        lamp_floor: 1,
        lamp_desk: 1,
        decor_clock: 1,
        decor_piggy: 1,
        pet_rabbit: 1
      },
      roomCatFilter: 'all',
      selectedPlacedUid: null,
      claimedLogMilestones: [1, 3],
      gachaSeries: 'cafe',
      gachaSpinning: false,
      visitingFriendId: null,
      friends: JSON.parse(JSON.stringify(FRIENDS_HOMES)),
      ledgerFilter: 'all',
      quickPresets: [
        { id: 'qp1', icon: '🧋', label: 'スイーツ', category: 'スイーツ・カフェ', amount: 220, type: 'expense', method: '現金' },
        { id: 'qp2', icon: '🖊️', label: '文具', category: '文具・雑貨', amount: 180, type: 'expense', method: '現金' },
        { id: 'qp3', icon: '📚', label: 'マンガ', category: '本・マンガ', amount: 520, type: 'expense', method: 'ICカード' }
      ],
      transactions: [
        { id: 't1', type: 'income', category: 'お小遣い・臨時', amount: 3500, method: '現金', note: '11月のおこづかい', date: '2026-11-01' },
        { id: 't2', type: 'expense', category: 'スイーツ・カフェ', amount: 240, method: '現金', note: '放課後のタピオカ', date: '2026-11-08' },
        { id: 't3', type: 'expense', category: '推し活・グッズ', amount: 480, method: '現金', note: '推しアクキー', date: '2026-11-14' },
        { id: 't4', type: 'expense', category: '文具・雑貨', amount: 300, method: 'ICカード', note: 'カラーペン2本', date: '2026-11-21' }
      ],
      wishlists: [
        { id: 'w1', title: 'ワイヤレスイヤホン', target: 4500 },
        { id: 'w2', title: '推しのライブグッズ', target: 2800 },
        { id: 'w3', title: '人気マンガ新刊セット', target: 1650 }
      ]
    };

    let state = loadState();
    let chatSession = null;
    let expenseChartInstance = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return { ...INITIAL_STATE, ...parsed, gachaSpinning: false };
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(INITIAL_STATE));
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function getTimeStr() {
      const d = new Date();
      return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }

    function getItem(id) {
      return FURNITURE_CATALOG.find(i => i.id === id);
    }

    function isParentMode() {
      return Boolean(state.parentManaged && state.mode === 'parent');
    }

    function openCatalogModal(catFilter = 'all') {
      const total = FURNITURE_CATALOG.length;
      const ownedCount = FURNITURE_CATALOG.filter(it => (state.inventory[it.id] || 0) > 0).length;
      const pct = Math.round((ownedCount / total) * 100);
      const list = FURNITURE_CATALOG.filter(it => catFilter === 'all' || it.cat === catFilter);

      openModal(`
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-sm font-black text-stone-800">📖 家具シール図鑑</h3>
              <p class="text-[10px] text-stone-500 font-bold">コンプリート：${ownedCount} / ${total} 種（${pct}%）</p>
            </div>
            <button type="button" id="closeCatalogM" class="text-stone-400 hover:text-stone-700 font-bold text-sm">✕</button>
          </div>

          <div class="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
            <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%"></div>
          </div>

          <div class="flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
            ${CAT_TABS.map(t => `
              <button type="button" data-cat-modal-filter="${t.id}" class="cat-modal-tab shrink-0 px-2 py-1 rounded-full text-[10px] font-extrabold ${catFilter === t.id ? 'bg-emerald-500 text-white' : 'bg-stone-100 text-stone-600'}">${t.label}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto no-scrollbar">
            ${list.map(it => {
              const count = state.inventory[it.id] || 0;
              const owned = count > 0;
              return `
                <div data-catalog-item="${it.id}" class="p-2 rounded-2xl border text-center flex flex-col items-center relative ${owned ? 'bg-[#FAF6F0] border-amber-200' : 'bg-stone-100/80 border-stone-200'}">
                  <div class="w-full flex items-center justify-between mb-0.5">
                    ${rarityBadge(it.rarity)}
                    ${owned ? `<span class="text-[8px] font-black text-stone-500">×${count}</span>` : `<span class="text-[8px] font-bold text-stone-400">未所持</span>`}
                  </div>
                  <div class="my-1 ${owned ? '' : 'opacity-25 grayscale'}">
                    ${renderItemVisual(it, 'w-11 h-11', true)}
                  </div>
                  <p class="text-[9px] font-extrabold truncate w-full ${owned ? 'text-stone-800' : 'text-stone-400'}">${owned ? escapeHtml(it.name) : '？？？'}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `);
      document.getElementById('closeCatalogM').addEventListener('click', closeModal);
      document.querySelectorAll('.cat-modal-tab').forEach(b => {
        b.addEventListener('click', () => openCatalogModal(b.dataset.catModalFilter));
      });
    }

    function renderItemVisual(item, sizeCls = 'w-11 h-11', useSmallOutline = true) {
      if (!item) return '';
      if (item.img) {
        return `<div class="${sizeCls} flex items-center justify-center"><img src="${item.img}" referrerpolicy="no-referrer" alt="${escapeHtml(item.name)}" onerror="this.classList.add('hidden');this.nextElementSibling.classList.remove('hidden');" class="max-w-full max-h-full object-contain ${useSmallOutline ? 'diorama-thumb' : 'diorama-sticker'}" /><span class="hidden text-2xl">${item.emoji || '🪑'}</span></div>`;
      }
      return `<div class="${sizeCls} rounded-xl border-2 border-stone-700/20 ${item.css || ''} flex items-center justify-center text-lg shadow-xs">${item.emoji || '🏠'}</div>`;
    }

    function showToast(msg, tone = 'emerald') {
      const container = document.getElementById('toastContainer');
      const tones = {
        emerald: 'bg-emerald-600 text-white',
        amber: 'bg-amber-500 text-white',
        pink: 'bg-pink-500 text-white',
        rose: 'bg-rose-500 text-white',
        slate: 'bg-stone-800 text-white'
      };
      const el = document.createElement('div');
      el.className = `px-3.5 py-2 rounded-2xl shadow-lg text-[11px] font-extrabold animate-pop text-center ${tones[tone] || tones.emerald}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-6px)';
        setTimeout(() => el.remove(), 220);
      }, 2200);
    }

    function openModal(html) {
      const overlay = document.getElementById('modalOverlay');
      const card = document.getElementById('modalCard');
      card.innerHTML = html;
      overlay.classList.remove('hidden');
      lucide.createIcons();
    }

    function closeModal() {
      document.getElementById('modalOverlay').classList.add('hidden');
    }

    function hasClaimableReward() {
      if (!state.user.loggedInToday) return true;
      return [1, 3, 5, 8, 12].some(c => state.user.totalLogs >= c && !state.claimedLogMilestones.includes(c));
    }

    function rarityBadge(r) {
      const map = {
        N: 'bg-stone-200 text-stone-700',
        R: 'bg-sky-100 text-sky-700',
        SR: 'bg-pink-100 text-pink-700',
        SSR: 'bg-amber-200 text-amber-900'
      };
      return `<span class="px-1.5 py-0.5 rounded text-[8px] font-black ${map[r] || map.N}">${r}</span>`;
    }

    function awardFurniture(itemIds, title, subtitle) {
      const grouped = [];
      const map = {};
      itemIds.forEach(id => {
        const it = getItem(id);
        if (!it) return;
        const wasNew = (state.inventory[id] || 0) === 0;
        state.inventory[id] = (state.inventory[id] || 0) + 1;
        if (!map[id]) {
          map[id] = { item: it, count: 1, isNew: wasNew };
          grouped.push(map[id]);
        } else {
          map[id].count += 1;
        }
      });
      const hasRare = grouped.some(g => g.item.rarity === 'SSR' || g.item.rarity === 'SR');
      if (typeof confetti === 'function') {
        confetti({ particleCount: hasRare ? 95 : 50, spread: 75, origin: { y: 0.6 } });
      }
      const cols = grouped.length >= 3 ? 'grid-cols-3' : grouped.length === 2 ? 'grid-cols-2' : 'grid-cols-1';
      openModal(`
        <div class="text-center space-y-3">
          <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">${escapeHtml(title)}</span>
          <div class="grid ${cols} gap-2 max-h-64 overflow-y-auto no-scrollbar">
            ${grouped.map(g => `
              <div class="p-2 rounded-2xl bg-[#FAF6F0] border border-amber-200 flex flex-col items-center relative">
                ${g.isNew ? '<span class="absolute -top-1 -left-1 px-1.5 rounded-full bg-rose-500 text-white text-[8px] font-black">NEW</span>' : ''}
                ${g.count > 1 ? `<span class="absolute -top-1 -right-1 px-1.5 rounded-full bg-stone-800 text-white text-[8px] font-black">×${g.count}</span>` : ''}
                ${rarityBadge(g.item.rarity)}
                <div class="my-1">${renderItemVisual(g.item, grouped.length >= 3 ? 'w-12 h-12' : 'w-16 h-16', grouped.length >= 3)}</div>
                <p class="text-[9px] font-black text-stone-800 truncate w-full">${escapeHtml(g.item.name)}</p>
              </div>
            `).join('')}
          </div>
          <p class="text-[11px] text-stone-500">${escapeHtml(subtitle)}</p>
          <button type="button" id="closeAwardModal" class="w-full py-2.5 rounded-2xl bg-emerald-500 text-white text-xs font-extrabold">マイルームで飾る！</button>
        </div>
      `);
      document.getElementById('closeAwardModal').addEventListener('click', () => { closeModal(); render(); });
    }

    /* ================= VIEW 1 (FIRST PAGE): HOME — ACCOUNTING & ALLOWANCE OVERVIEW ================= */
    function renderHome() {
      const spent = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
      const income = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
      const budget = Math.max(1, state.user.monthlyBudget);
      const saved = budget - spent;
      const rate = Math.max(0, Math.round((saved / budget) * 100));
      const spentPct = Math.min(100, Math.round((spent / budget) * 100));
      const topWish = state.wishlists[0];
      const wishPct = topWish ? Math.min(100, Math.round((state.user.balance / Math.max(1, topWish.target)) * 100)) : 0;
      const recentTxs = state.transactions.slice(0, 3);

      return `
        <!-- Main Allowance Balance & Budget Card -->
        <section class="rounded-3xl p-4 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white shadow-md space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-[10px] font-bold text-emerald-100">今月のおこづかい残高</p>
              <p class="text-2xl font-black tracking-tight mt-0.5">¥${state.user.balance.toLocaleString()}</p>
            </div>
            <div class="text-right">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold">節約率 ${rate}%</span>
              <p class="text-[10px] text-emerald-100 font-bold mt-1">今月の収入 +¥${income.toLocaleString()}</p>
            </div>
          </div>

          <div class="bg-black/15 rounded-2xl p-2.5 space-y-1.5">
            <div class="flex justify-between text-[10px] font-bold">
              <span>今月の支出 ¥${spent.toLocaleString()}</span>
              <button type="button" id="editBudgetQuickBtn" class="underline text-emerald-100">${state.parentManaged && state.mode === 'child' ? `🔒 予算 ¥${budget.toLocaleString()}` : `予算 ¥${budget.toLocaleString()} ✎`}</button>
            </div>
            <div class="w-full h-2 bg-black/25 rounded-full overflow-hidden">
              <div class="h-full bg-amber-300 rounded-full transition-all duration-500" style="width: ${spentPct}%"></div>
            </div>
            <div class="flex justify-between text-[10px] text-emerald-50 font-bold">
              <span>${saved >= 0 ? `あと ¥${saved.toLocaleString()} つかえるよ` : `¥${Math.abs(saved).toLocaleString()} オーバー`}</span>
              <span>累計記帳 ${state.user.totalLogs}回</span>
            </div>
          </div>
        </section>

        <!-- Primary Actions: Chat Log, My Room & Chores -->
        <section class="grid grid-cols-3 gap-2">
          <button type="button" id="homeToLedgerBtn" class="p-2.5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-400 shadow-xs text-left transition">
            <div class="flex items-center justify-between mb-1">
              <span class="text-base">💬</span>
              <span class="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[8px] font-extrabold">券+1</span>
            </div>
            <p class="text-[11px] font-black text-stone-800">トーク記帳</p>
            <p class="text-[9px] text-stone-500 mt-0.5 truncate">LINE風入力</p>
          </button>

          <button type="button" id="homeToChoresBtn" class="p-2.5 rounded-2xl bg-white border border-indigo-200 hover:border-indigo-400 shadow-xs text-left transition">
            <div class="flex items-center justify-between mb-1">
              <span class="text-base">🧹</span>
              <span class="px-1.5 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-[8px] font-extrabold">${state.user.points || 0}pt</span>
            </div>
            <p class="text-[11px] font-black text-stone-800">お手伝い</p>
            <p class="text-[9px] text-stone-500 mt-0.5 truncate">Pt・おこづかい</p>
          </button>

          <button type="button" id="homeToRoomBtn" class="p-2.5 rounded-2xl bg-white border border-amber-200 hover:border-amber-400 shadow-xs text-left transition">
            <div class="flex items-center justify-between mb-1">
              <span class="text-base">🏡</span>
              <span class="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[8px] font-extrabold">${state.room.placed.length}個</span>
            </div>
            <p class="text-[11px] font-black text-stone-800">マイルーム</p>
            <p class="text-[9px] text-stone-500 mt-0.5 truncate">造景デコ</p>
          </button>
        </section>

        <!-- Recent Ledger Transactions -->
        <section class="bg-white rounded-2xl p-3.5 border border-stone-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-stone-800">📝 最近の記帳</h2>
            <button type="button" id="homeSeeAllTxBtn" class="text-[10px] font-extrabold text-emerald-600">すべて見る →</button>
          </div>
          <div class="divide-y divide-stone-100">
            ${recentTxs.map(t => {
              const meta = LEDGER_CATS[t.category] || LEDGER_CATS['その他'];
              return `
                <div class="py-1.5 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-base shrink-0">${meta.icon}</span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold text-stone-800 truncate">${escapeHtml(t.note)}</p>
                      <p class="text-[10px] text-stone-400">${escapeHtml(t.date)} ・ ${escapeHtml(t.category)}</p>
                    </div>
                  </div>
                  <span class="text-xs font-black shrink-0 ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${t.type === 'expense' ? '-' : '+'}¥${Number(t.amount).toLocaleString()}</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Spending Breakdown Donut Chart -->
        <section class="bg-white rounded-2xl p-3.5 border border-stone-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-stone-800">📊 今月のカテゴリ別支出</h2>
            <span class="text-[10px] font-extrabold text-rose-500">合計 ¥${spent.toLocaleString()}</span>
          </div>
          <div class="relative h-40"><canvas id="expenseChart"></canvas></div>
        </section>

        ${isParentMode() ? `
          <div class="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-[10px] font-bold text-indigo-800">
            👀 親モード中：子どもの記帳・残高の閲覧、月予算の変更、お手伝いの承認・追加ができます（ガチャ券の使用はできません）。
          </div>
        ` : ''}

        <!-- Wishlist Goal Widget -->
        <section class="bg-white rounded-2xl p-3.5 border border-stone-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-stone-800">🎯 ほしい物目標</h2>
            ${isParentMode() ? `<span class="text-[9px] font-bold text-stone-400">閲覧のみ</span>` : `<button type="button" id="openAddWishBtn" class="px-2 py-0.5 rounded-lg bg-stone-800 text-white text-[10px] font-extrabold">＋ 追加</button>`}
          </div>
          ${topWish ? `
            <div class="space-y-1.5">
              ${state.wishlists.map((w, idx) => {
                const pct = Math.min(100, Math.round((state.user.balance / Math.max(1, w.target)) * 100));
                return `
                  <div class="p-2 rounded-xl bg-[#FAF6F0] border border-stone-200/80 space-y-1">
                    <div class="flex items-center justify-between text-[11px] font-extrabold">
                      <span class="truncate">${idx + 1}位・${escapeHtml(w.title)}</span>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <span class="text-emerald-600">${pct}%</span>
                        ${isParentMode() ? '' : `<button type="button" data-del-wish="${w.id}" class="del-wish-btn text-stone-400 hover:text-rose-500">×</button>`}
                      </div>
                    </div>
                    <div class="w-full h-1.5 bg-white rounded-full overflow-hidden">
                      <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : '<p class="text-[11px] text-stone-400">目標を追加してみよう！</p>'}
          <div class="flex justify-end pt-1">
            <button type="button" id="resetDemoBtn" class="text-[10px] text-stone-400 hover:text-rose-500 underline">テストデータを初期化</button>
          </div>
        </section>
      `;
    }

    /* ================= SHARED 2D DIORAMA ROOM CANVAS (IRASUTOYA + UNIFORM WHITE OUTLINE) ================= */
    function renderRoomStage({ wallId, floorId, placedItems, interactive = true, selectedUid = null }) {
      const wall = getItem(wallId) || getItem('wall_cream');
      const floor = getItem(floorId) || getItem('floor_wood');
      const isNight = wallId === 'wall_star';

      return `
        <div id="${interactive ? 'myRoomCanvas' : 'friendRoomCanvas'}" class="relative w-full h-64 rounded-3xl overflow-hidden border-2 border-amber-300/80 shadow-inner select-none">
          <!-- Wall -->
          <div data-dict-item="${wall.id}" class="absolute inset-x-0 top-0 h-[56%] ${wall.css}">
            <div class="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-16 rounded-2xl border-[3px] border-[#8C6D53] overflow-hidden shadow-xs ${isNight ? 'bg-indigo-950' : 'bg-sky-200'}">
              ${isNight
                ? `<div class="absolute top-2 right-3 w-4 h-4 rounded-full bg-amber-200"></div><div class="absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-white"></div>`
                : `<div class="absolute -bottom-3 -left-2 w-12 h-8 rounded-full bg-white/85"></div><div class="absolute -bottom-2 right-0 w-10 h-7 rounded-full bg-white/80"></div><div class="absolute top-2 right-2.5 w-4 h-4 rounded-full bg-amber-300"></div>`
              }
              <div class="absolute inset-x-0 top-1/2 h-[2px] bg-[#8C6D53]"></div>
              <div class="absolute inset-y-0 left-1/2 w-[2px] bg-[#8C6D53]"></div>
            </div>
            <div class="absolute inset-x-0 bottom-0 h-2.5 bg-[#E8D5BD] border-t border-b border-[#B89B7A]"></div>
          </div>

          <!-- Floor -->
          <div data-dict-item="${floor.id}" class="absolute inset-x-0 bottom-0 h-[44%] ${floor.css}"></div>

          <!-- Placed Irasutoya Diorama Stickers (Uniform White Die-cut Outline) -->
          ${placedItems.map(p => {
            const item = getItem(p.itemId);
            if (!item || !item.img) return '';
            const isSel = interactive && selectedUid === p.uid;
            const scale = p.scale || 1;
            const w = Math.round((item.w || 64) * scale);
            return `
              <div
                data-placed-uid="${p.uid}"
                class="room-placed-item absolute -translate-x-1/2 -translate-y-1/2 ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${isSel ? 'z-30' : 'z-10'}"
                style="left: ${p.x}%; top: ${p.y}%; width: ${w}px; height: ${w}px;"
              >
                <img
                  src="${item.img}"
                  referrerpolicy="no-referrer"
                  draggable="false"
                  alt="${escapeHtml(item.name)}"
                  class="w-full h-full object-contain ${isSel ? 'diorama-sticker-selected' : 'diorama-sticker'}"
                  style="transform: ${p.flip ? 'scaleX(-1)' : 'scaleX(1)'};"
                />
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    /* ================= VIEW 3: MY ROOM DECORATOR ================= */
    function renderMyRoom() {
      const selectedPlaced = state.room.placed.find(p => p.uid === state.selectedPlacedUid);
      const selectedMeta = selectedPlaced ? getItem(selectedPlaced.itemId) : null;
      const ownedItems = FURNITURE_CATALOG.filter(it => (state.inventory[it.id] || 0) > 0 && (state.roomCatFilter === 'all' || it.cat === state.roomCatFilter));
      const totalUnique = FURNITURE_CATALOG.filter(it => (state.inventory[it.id] || 0) > 0).length;

      return `
        <div class="flex items-center justify-between px-0.5">
          <div>
            <h2 class="text-xs font-black text-stone-800">🏡 ${escapeHtml(state.user.roomName)}</h2>
            <p class="text-[10px] text-stone-500 font-bold">白フチ造景シールをドラッグで自由にレイアウト！</p>
          </div>
          <button type="button" id="openCatalogModalBtn" class="px-2.5 py-1 rounded-full bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-900 text-[10px] font-extrabold transition">📖 図鑑 ${totalUnique}/${FURNITURE_CATALOG.length}</button>
        </div>

        ${renderRoomStage({
          wallId: state.room.wall,
          floorId: state.room.floor,
          placedItems: state.room.placed,
          interactive: !isParentMode(),
          selectedUid: isParentMode() ? null : state.selectedPlacedUid
        })}

        ${selectedPlaced && selectedMeta ? `
          <div class="bg-amber-50 border border-amber-300 rounded-2xl p-2.5 space-y-2 animate-pop">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-black text-amber-950 truncate">${escapeHtml(selectedMeta.name)}</span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" id="flipSelectedBtn" class="px-2 py-1 rounded-xl bg-white border border-amber-300 text-[10px] font-extrabold text-stone-700">↔ 反転</button>
                <button type="button" id="frontSelectedBtn" class="px-2 py-1 rounded-xl bg-white border border-amber-300 text-[10px] font-extrabold text-stone-700">⬆ 手前</button>
                <button type="button" id="removeSelectedBtn" class="px-2 py-1 rounded-xl bg-rose-500 text-white text-[10px] font-extrabold">片付ける</button>
              </div>
            </div>
            <div class="flex items-center gap-2 bg-white/80 rounded-xl px-2.5 py-1.5 border border-amber-200/80">
              <span class="text-[10px] font-extrabold text-stone-600 shrink-0">サイズ</span>
              <button type="button" id="sizeDownBtn" class="w-6 h-6 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">−</button>
              <input type="range" id="stickerSizeSlider" min="60" max="180" step="5" value="${Math.round((selectedPlaced.scale || 1) * 100)}" class="flex-1 accent-amber-500 h-1.5 cursor-pointer" />
              <button type="button" id="sizeUpBtn" class="w-6 h-6 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">＋</button>
              <span id="stickerSizeLabel" class="text-[10px] font-black text-amber-800 w-9 text-right shrink-0">${Math.round((selectedPlaced.scale || 1) * 100)}%</span>
            </div>
          </div>
        ` : `
          <div class="flex items-center justify-between bg-white rounded-2xl px-3 py-2 border border-stone-200 text-[10px] font-bold text-stone-600">
            <span>配置中：${state.room.placed.length}個</span>
            <button type="button" id="goQuickLogFromRoom" class="text-emerald-600 font-extrabold hover:underline">記帳してガチャ券GET →</button>
          </div>
        `}

        ${isParentMode() ? `<div class="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-[10px] font-bold text-indigo-800">👀 親モード中はマイルームの閲覧のみ可能です（配置変更は子どもモードで操作してください）。</div>` : ''}
        <section class="bg-white rounded-3xl p-3 border border-stone-200 shadow-xs space-y-2.5 ${isParentMode() ? 'opacity-65 pointer-events-none' : ''}">
          <h3 class="text-xs font-black text-stone-800">📦 もっている家具シール（タップで配置/変更）</h3>
          <div class="flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
            ${CAT_TABS.map(t => `
              <button type="button" data-room-cat="${t.id}" class="room-cat-btn shrink-0 px-2.5 py-1 rounded-full text-[10px] font-extrabold transition ${state.roomCatFilter === t.id ? 'bg-emerald-500 text-white' : 'bg-stone-100 text-stone-600'}">${t.label}</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-4 gap-2">
            ${ownedItems.length === 0 ? `<p class="col-span-4 text-[11px] text-stone-400 text-center py-4">ガチャやログインで家具シールを集めよう！</p>` : ownedItems.map(it => {
              const count = state.inventory[it.id] || 0;
              const isApplied = (it.cat === 'wall' && state.room.wall === it.id) || (it.cat === 'floor' && state.room.floor === it.id);
              return `
                <button type="button" data-inv-item="${it.id}" class="inv-item-btn p-1.5 rounded-2xl border-2 text-center flex flex-col items-center relative transition ${isApplied ? 'bg-emerald-50 border-emerald-400' : 'bg-[#FAF6F0] border-stone-200 hover:border-amber-300'}">
                  <span class="absolute -top-1 -right-1 px-1.5 rounded-full bg-stone-800 text-white text-[8px] font-extrabold z-10">×${count}</span>
                  ${renderItemVisual(it, 'w-11 h-11', true)}
                  <p class="text-[8px] font-extrabold text-stone-700 truncate w-full mt-1">${escapeHtml(it.name)}</p>
                  ${isApplied ? '<span class="text-[8px] font-black text-emerald-600">適用中</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    /* ================= VIEW 2: LINE-STYLE CHAT LEDGER ================= */
    function ensureChatSession() {
      if (!chatSession) {
        chatSession = {
          step: 'type',
          draft: { type: null, category: null, amount: null, method: '現金', note: '' },
          messages: [{
            id: 'm_init',
            sender: 'bot',
            text: 'おかえり！今日のおこづかいをトークで記帳しよう🏡\n記帳すると家具ガチャ券＋1枚もらえるよ！',
            time: getTimeStr()
          }]
        };
      }
      return chatSession;
    }

    function renderLedger() {
      const s = ensureChatSession();
      const filtered = state.transactions.filter(t => state.ledgerFilter === 'all' || t.type === state.ledgerFilter);
      const expenseCats = ['スイーツ・カフェ', '推し活・グッズ', '文具・雑貨', 'ゲーム・課金', '本・マンガ', 'その他'];
      const incomeCats = ['お小遣い・臨時', 'その他'];

      let quickHtml = '';
      if (s.step === 'type') {
        quickHtml = `
          <div class="w-full flex gap-1.5">
            <button type="button" data-chat-type="expense" class="chat-type-btn flex-1 py-2 rounded-xl bg-rose-500 text-white text-xs font-extrabold">💸 支出（使った）</button>
            <button type="button" data-chat-type="income" class="chat-type-btn flex-1 py-2 rounded-xl bg-emerald-500 text-white text-xs font-extrabold">💴 収入（もらった）</button>
          </div>
          <div class="w-full pt-1.5 mt-1 border-t border-stone-200 flex flex-wrap gap-1 items-center">
            <span class="text-[10px] font-extrabold text-stone-500">⚡ いつもの：</span>
            ${state.quickPresets.map(qp => `
              <button type="button" data-preset-id="${qp.id}" class="chat-preset-btn px-2 py-1 rounded-full bg-white border border-stone-200 text-[10px] font-extrabold">${qp.icon} ${escapeHtml(qp.label)} ¥${qp.amount}</button>
            `).join('')}
          </div>
        `;
      } else if (s.step === 'category') {
        const cats = s.draft.type === 'income' ? incomeCats : expenseCats;
        quickHtml = cats.map(c => `<button type="button" data-chat-cat="${escapeHtml(c)}" class="chat-cat-btn px-2.5 py-1.5 rounded-full bg-white border border-stone-200 text-[11px] font-extrabold">${LEDGER_CATS[c].icon} ${escapeHtml(c)}</button>`).join('')
          + `<button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-stone-200 text-stone-600 text-[10px] font-bold">↩ 戻る</button>`;
      } else if (s.step === 'amount') {
        const amts = s.draft.type === 'income' ? [500, 1000, 2000, 3500] : [150, 300, 500, 1000];
        quickHtml = amts.map(a => `<button type="button" data-chat-amt="${a}" class="chat-amt-btn px-3 py-1.5 rounded-full bg-white border border-stone-200 text-[11px] font-extrabold">¥${a.toLocaleString()}</button>`).join('')
          + `<button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-stone-200 text-stone-600 text-[10px] font-bold">↩ 戻る</button>`;
      } else if (s.step === 'method') {
        quickHtml = `
          <button type="button" data-chat-method="現金" class="chat-method-btn px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-extrabold">💵 現金</button>
          <button type="button" data-chat-method="ICカード" class="chat-method-btn px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-extrabold">💳 ICカード</button>
          <button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-stone-200 text-stone-600 text-[10px] font-bold">↩ 戻る</button>
        `;
      } else if (s.step === 'memo') {
        quickHtml = `
          <button type="button" id="chatSkipMemoBtn" class="px-3 py-1.5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold">✅ メモなしで登録</button>
          <button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-stone-200 text-stone-600 text-[10px] font-bold">↩ 戻る</button>
        `;
      } else {
        quickHtml = `<button type="button" id="chatContinueBtn" class="w-full py-2 rounded-xl bg-stone-800 text-white text-xs font-extrabold">＋ 続けて記帳する</button>`;
      }

      const inputDisabled = s.step !== 'amount' && s.step !== 'memo';
      const placeholder = s.step === 'amount' ? '金額を入力（例: 380）' : s.step === 'memo' ? 'メモを入力して送信' : '上のボタンから選んでね';

      return `
        <section class="rounded-3xl overflow-hidden border border-stone-200 shadow-xs bg-white flex flex-col">
          <div class="bg-[#3D312A] text-white px-3.5 py-2.5 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center overflow-hidden shrink-0">
                <img src="${IRA.piggy}" referrerpolicy="no-referrer" alt="貯金箱" class="w-full h-full object-contain" />
              </div>
              <div>
                <h2 class="text-xs font-extrabold">おこづかいトーク記帳</h2>
                <p class="text-[10px] text-amber-200">累計 ${state.user.totalLogs}回記帳 ・ ガチャ券もらえる！</p>
              </div>
            </div>
            <button type="button" id="chatResetBtn" class="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold">リセット</button>
          </div>

          <div id="chatMessageList" class="line-chat-bg px-3 py-3 space-y-2.5 h-60 overflow-y-auto no-scrollbar">
            ${s.messages.map(msg => {
              if (msg.sender === 'bot') {
                return `
                  <div class="flex items-start gap-2 animate-pop">
                    <div class="w-7 h-7 rounded-full bg-white border border-amber-200 p-0.5 flex items-center justify-center shrink-0 mt-0.5 overflow-hidden">
                      <img src="${IRA.piggy}" referrerpolicy="no-referrer" alt="bot" class="w-full h-full object-contain" />
                    </div>
                    <div class="max-w-[82%] flex items-end gap-1">
                      <div class="bubble-left px-3 py-2 text-[11px] font-bold leading-relaxed">
                        <div class="whitespace-pre-line">${escapeHtml(msg.text)}</div>
                        ${msg.receipt ? `
                          <div class="mt-2 p-2 rounded-xl border ${msg.receipt.undone ? 'bg-stone-100 opacity-65' : 'bg-amber-50 border-amber-200'} space-y-1">
                            <div class="flex justify-between font-extrabold text-[11px]">
                              <span>${msg.receipt.icon} ${escapeHtml(msg.receipt.category)}</span>
                              <span class="${msg.receipt.undone ? 'line-through text-stone-400' : msg.receipt.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${msg.receipt.type === 'expense' ? '-' : '+'}¥${Number(msg.receipt.amount).toLocaleString()}</span>
                            </div>
                            <div class="flex justify-between text-[10px] text-stone-500">
                              <span>🎟️ ガチャ券+1 ・ 残高 ¥${Number(msg.receipt.balanceAfter).toLocaleString()}</span>
                              ${msg.receipt.undone
                                ? `<span>取消済</span>`
                                : (isParentMode() ? '' : `<button type="button" data-undo-tx="${msg.receipt.txId}" data-undo-msg="${msg.id}" class="undo-receipt-btn text-rose-500 font-extrabold">↩ 取消</button>`)
                              }
                            </div>
                          </div>
                        ` : ''}
                      </div>
                      <span class="text-[9px] text-white/90 font-bold shrink-0">${escapeHtml(msg.time)}</span>
                    </div>
                  </div>
                `;
              }
              return `
                <div class="flex items-end justify-end gap-1 animate-pop">
                  <div class="flex flex-col items-end leading-tight pb-0.5 shrink-0">
                    <span class="text-[8px] text-white/95 font-extrabold">既読</span>
                    <span class="text-[8px] text-white/85 font-bold">${escapeHtml(msg.time)}</span>
                  </div>
                  <div class="bubble-right max-w-[75%] px-3 py-2 text-[11px] font-extrabold">${escapeHtml(msg.text)}</div>
                </div>
              `;
            }).join('')}
          </div>

          ${isParentMode() ? `
            <div class="bg-indigo-50 border-t border-indigo-200 px-3 py-2.5 text-center text-[11px] font-extrabold text-indigo-800">
              👀 親モード（閲覧専用）：子どもの記帳内容を確認できます
            </div>
          ` : `
            <div class="bg-stone-50 border-t border-stone-200 px-2.5 py-2 flex flex-wrap gap-1.5 items-center">${quickHtml}</div>

            <form id="chatInputForm" class="bg-white border-t border-stone-200 px-2.5 py-2 flex items-center gap-1.5">
              <input type="${s.step === 'amount' ? 'number' : 'text'}" id="chatTextInput" ${s.step === 'amount' ? 'min="1" max="100000" inputmode="numeric"' : 'maxlength="40"'} ${inputDisabled ? 'disabled' : ''} placeholder="${placeholder}" class="flex-1 min-w-0 px-3 py-2 rounded-full bg-stone-100 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400 disabled:opacity-55" />
              <button type="submit" ${inputDisabled ? 'disabled' : ''} class="px-3.5 py-2 rounded-full text-xs font-extrabold shrink-0 ${inputDisabled ? 'bg-stone-200 text-stone-400' : 'bg-[#06C755] text-white'}">送信</button>
            </form>
          `}
        </section>

        <section class="bg-white rounded-2xl p-3.5 border border-stone-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-black">すべての記帳履歴</h3>
            <div class="flex gap-1">
              <button type="button" data-filter="all" class="filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'all' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-500'}">すべて</button>
              <button type="button" data-filter="expense" class="filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'expense' ? 'bg-rose-500 text-white' : 'bg-stone-100 text-stone-500'}">支出</button>
              <button type="button" data-filter="income" class="filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'income' ? 'bg-emerald-500 text-white' : 'bg-stone-100 text-stone-500'}">収入</button>
            </div>
          </div>
          <div class="divide-y divide-stone-100">
            ${filtered.map(t => {
              const meta = LEDGER_CATS[t.category] || LEDGER_CATS['その他'];
              return `
                <div class="py-2 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-base shrink-0">${meta.icon}</span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold truncate">${escapeHtml(t.note)}</p>
                      <p class="text-[10px] text-stone-400">${escapeHtml(t.date)} ・ ${escapeHtml(t.category)}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="text-xs font-black ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${t.type === 'expense' ? '-' : '+'}¥${Number(t.amount).toLocaleString()}</span>
                    ${isParentMode() ? '' : `<button type="button" data-del-tx="${t.id}" class="del-tx-btn text-stone-300 hover:text-rose-500 p-1"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>`}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    /* ================= VIEW 4: REWARDS, GACHA & CHORES ================= */
    function renderRewards() {
      const pendingCount = (state.chores || []).filter(c => c.status === 'pending').length;
      const isParentView = state.parentManaged && state.mode === 'parent';

      const subTabsHtml = `
        <div class="grid grid-cols-2 gap-1 bg-amber-100/80 p-1 rounded-2xl border border-amber-200">
          <button type="button" data-rw-tab="gacha" class="rw-tab-btn py-1.5 rounded-xl text-[11px] font-extrabold transition ${state.rewardsSubTab === 'gacha' ? 'bg-white text-amber-800 shadow-xs' : 'text-amber-900/70'}">🎁 ガチャ・ログイン</button>
          <button type="button" data-rw-tab="chores" class="rw-tab-btn py-1.5 rounded-xl text-[11px] font-extrabold transition relative ${state.rewardsSubTab === 'chores' ? 'bg-white text-indigo-700 shadow-xs' : 'text-amber-900/70'}">
            🧹 お手伝い ${pendingCount > 0 ? `<span class="ml-1 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[9px]">${pendingCount}</span>` : ''}
          </button>
        </div>
      `;

      if (state.rewardsSubTab === 'chores') {
        return `
          ${subTabsHtml}
          <!-- Points & Exchange Banner -->
          <section class="rounded-3xl p-4 bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-sm flex items-center justify-between gap-2">
            <div>
              <p class="text-[10px] text-indigo-100 font-bold">お手伝いポイント（1pt ＝ ¥1）</p>
              <p class="text-2xl font-black leading-tight mt-0.5">${(state.user.points || 0).toLocaleString()} pt</p>
              <p class="text-[10px] text-indigo-100 mt-0.5">おこづかい直接報酬のお手伝いもあるよ！</p>
            </div>
            <button type="button" id="exchangePtBtn" ${(state.user.points || 0) < 50 || isParentView ? 'disabled' : ''} class="px-3 py-2 rounded-2xl text-xs font-extrabold shrink-0 ${(state.user.points || 0) >= 50 && !isParentView ? 'bg-white text-indigo-700 shadow-xs' : 'bg-indigo-400/50 text-indigo-200 cursor-not-allowed'}">${isParentView ? '子ども操作' : '50pt 換金'}</button>
          </section>

          <!-- Parent Management Status Bar -->
          <section class="bg-white rounded-2xl px-3 py-2.5 border border-stone-200 flex items-center justify-between gap-2">
            <div class="text-[10px] font-bold text-stone-600">
              ${state.parentManaged
                ? (isParentView ? '🔓 親モード中：承認＆お手伝い追加ができます' : '🔒 親管理ON：承認には右上の「🔒親」でロック解除')
                : '💡 親管理OFF（自分で管理中・設定から親ロックON可）'}
            </div>
            ${state.parentManaged && !isParentView
              ? `<button type="button" id="unlockParentFromChoresBtn" class="px-2.5 py-1 rounded-xl bg-indigo-600 text-white text-[10px] font-extrabold shrink-0">🔒 親で承認</button>`
              : `<button type="button" id="openSettingsFromChoresBtn" class="px-2 py-1 rounded-xl bg-stone-100 text-stone-600 text-[10px] font-extrabold shrink-0">設定</button>`
            }
          </section>

          ${(isParentView || !state.parentManaged) ? `
            <!-- Add New Chore Form (Parent or Self-Managed) -->
            <section class="bg-white rounded-2xl p-3 border border-indigo-200 shadow-xs space-y-2">
              <h3 class="text-xs font-black text-indigo-900">＋ お手伝いを追加（ポイント / おこづかい）</h3>
              <form id="addChoreForm" class="space-y-2">
                <input type="text" id="newChoreTitle" required maxlength="24" placeholder="例: ゴミ出し、洗濯物たたみ" class="w-full px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold" />
                <div class="flex gap-1.5">
                  <input type="number" id="newChoreReward" required min="10" max="5000" step="10" placeholder="報酬" class="flex-1 min-w-0 px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold" />
                  <select id="newChoreUnit" class="px-2.5 py-1.5 rounded-xl border border-stone-200 text-xs font-extrabold bg-white">
                    <option value="pt">pt（ポイント）</option>
                    <option value="yen">円（おこづかい）</option>
                  </select>
                  <button type="submit" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shrink-0">追加</button>
                </div>
              </form>
            </section>
          ` : ''}

          <!-- Chores List -->
          <section class="bg-white rounded-3xl p-3.5 border border-stone-200 shadow-xs space-y-2">
            <h3 class="text-xs font-black text-stone-800">お手伝いリスト（承認でガチャ券+1も！）</h3>
            <div class="space-y-2">
              ${(state.chores || []).map(c => {
                const rewardBadge = c.unit === 'yen'
                  ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-black">+¥${c.reward} おこづかい</span>`
                  : `<span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-black">+${c.reward} pt</span>`;
                let actionBtn = '';
                if (c.status === 'available') {
                  actionBtn = isParentView
                    ? `<span class="text-[10px] font-bold text-stone-400">未実施</span>`
                    : `<button type="button" data-chore-done="${c.id}" class="chore-done-btn px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-white text-[11px] font-extrabold">やったよ！</button>`;
                } else if (c.status === 'pending') {
                  actionBtn = (!state.parentManaged || isParentView)
                    ? `<button type="button" data-chore-approve="${c.id}" class="chore-approve-btn px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-extrabold">承認する</button>`
                    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">親の確認待ち</span>`;
                } else {
                  actionBtn = `<button type="button" data-chore-reset="${c.id}" class="chore-reset-btn px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold" title="もう一度やる">達成済 ↻</button>`;
                }
                return `
                  <div class="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#FAF6F0] border border-stone-200/80">
                    <div class="min-w-0 space-y-1">
                      <p class="text-xs font-extrabold text-stone-800 truncate">${escapeHtml(c.title)}</p>
                      ${rewardBadge}
                    </div>
                    <div class="shrink-0">${actionBtn}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }

      const loginDays = [
        { day: 1, label: 'ケーキ', reward: 'dish_cake' },
        { day: 2, label: '券+1', ticket: 1 },
        { day: 3, label: 'レンガ壁', reward: 'wall_brick' },
        { day: 4, label: 'くまぬい', reward: 'decor_bear' },
        { day: 5, label: '券+2', ticket: 2 },
        { day: 6, label: 'カーテン', reward: 'decor_curtain' },
        { day: 7, label: 'SSR柴犬', reward: 'pet_shiba' }
      ];
      const logMilestones = [
        { count: 1, label: 'はじめての記帳', reward: 'dish_cookie' },
        { count: 3, label: '累計 3回記帳', reward: 'desk_chair' },
        { count: 5, label: '累計 5回記帳', reward: 'wall_sakura' },
        { count: 8, label: '累計 8回記帳', reward: 'bed_wood' },
        { count: 12, label: '累計 12回記帳（SSR）', reward: 'pet_cat' }
      ];

      return `
        ${subTabsHtml}
        <section class="rounded-3xl p-4 bg-gradient-to-br from-amber-50 via-orange-50 to-white border-2 border-amber-200 shadow-xs space-y-3 text-center">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-full bg-white border border-amber-300 text-amber-900 text-[10px] font-extrabold">🎟️ ガチャ券：${state.user.tickets}枚</span>
            <div class="flex gap-1">
              <button type="button" data-gacha-series="cafe" class="gacha-series-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.gachaSeries === 'cafe' ? 'bg-amber-500 text-white' : 'bg-white text-stone-500 border'}">☕ カフェ＆家具</button>
              <button type="button" data-gacha-series="pet" class="gacha-series-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.gachaSeries === 'pet' ? 'bg-pink-500 text-white' : 'bg-white text-stone-500 border'}">🐾 ペット＆雑貨</button>
            </div>
          </div>

          <div class="py-1 flex flex-col items-center">
            <div class="w-24 h-24 rounded-3xl bg-white border-2 border-amber-300 shadow-inner p-2 flex items-center justify-center ${state.gachaSpinning ? 'animate-wobble' : ''}">
              <img src="${state.gachaSeries === 'cafe' ? IRA.sofa : IRA.cat}" referrerpolicy="no-referrer" alt="gacha" class="w-full h-full object-contain diorama-thumb" />
            </div>
            <p class="text-[11px] font-extrabold text-stone-700 mt-1.5">${state.gachaSeries === 'cafe' ? 'ソファ・机・本棚・壁紙・スイーツが出る！' : 'ネコ・柴犬・ペンギン・ギター・TVが出る！'}</p>
          </div>

          ${isParentView ? `
            <div class="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-[11px] font-extrabold text-indigo-800">
              🔒 親モード中はガチャ券を使用できません（子どもモードで引いてね）
            </div>
          ` : `
            <div class="grid grid-cols-2 gap-2">
              <button type="button" id="pullFurniture1Btn" ${state.user.tickets < 1 || state.gachaSpinning ? 'disabled' : ''} class="py-2.5 rounded-2xl text-xs font-extrabold ${state.user.tickets >= 1 && !state.gachaSpinning ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-xs' : 'bg-stone-200 text-stone-400'}">1回引く（1枚）</button>
              <button type="button" id="pullFurniture5Btn" ${state.user.tickets < 5 || state.gachaSpinning ? 'disabled' : ''} class="py-2.5 rounded-2xl text-xs font-extrabold ${state.user.tickets >= 5 && !state.gachaSpinning ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs' : 'bg-stone-200 text-stone-400'}">✨ 5連（SR以上確定）</button>
            </div>
            <button type="button" id="pullFurnitureAllBtn" ${state.user.tickets < 1 || state.gachaSpinning ? 'disabled' : ''} class="w-full py-2.5 rounded-2xl text-xs font-black transition ${state.user.tickets >= 1 && !state.gachaSpinning ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white shadow-sm' : 'bg-stone-200 text-stone-400'}">
              🔥 ぜんぶ引く（${state.user.tickets}枚まとめて消費！）
            </button>
          `}
          <button type="button" id="openCatalogFromGachaBtn" class="text-[10px] font-extrabold text-amber-800 underline">📖 全${FURNITURE_CATALOG.length}種の家具シール図鑑を見る</button>
        </section>

        <section class="bg-white rounded-3xl p-3.5 border border-stone-200 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-xs font-black text-stone-800">📅 毎日＆連続ログインボーナス</h3>
              <p class="text-[10px] text-stone-500">現在 ${state.user.streakDays}日連続！7日目はSSR黒柴犬🐾</p>
            </div>
            <button type="button" id="claimDailyLoginBtn" ${state.user.loggedInToday || isParentView ? 'disabled' : ''} class="px-3 py-1.5 rounded-xl text-[11px] font-extrabold shrink-0 ${state.user.loggedInToday || isParentView ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : 'bg-emerald-500 text-white shadow-xs'}">${isParentView ? '子ども操作' : state.user.loggedInToday ? '受取済' : 'スタンプを押す'}</button>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center">
            ${loginDays.map(d => {
              const done = d.day <= state.user.streakDays;
              const isNext = !state.user.loggedInToday && d.day === state.user.streakDays + 1;
              return `
                <div class="p-1 rounded-xl border ${done ? 'bg-emerald-50 border-emerald-300' : isNext ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-300' : 'bg-stone-50 border-stone-200'}">
                  <p class="text-[8px] font-extrabold text-stone-500">${d.day}日</p>
                  <div class="text-sm my-0.5">${done ? '✅' : d.day === 7 ? '🐶' : d.ticket ? '🎟️' : '🎁'}</div>
                  <p class="text-[7px] font-bold text-stone-600 leading-tight truncate">${d.label}</p>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="bg-white rounded-3xl p-3.5 border border-stone-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-black text-stone-800">📝 記帳回数ミッション</h3>
            <span class="text-[10px] font-extrabold text-emerald-700">累計 ${state.user.totalLogs}回</span>
          </div>
          <div class="space-y-1.5">
            ${logMilestones.map(ms => {
              const item = getItem(ms.reward);
              const reached = state.user.totalLogs >= ms.count;
              const claimed = state.claimedLogMilestones.includes(ms.count);
              return `
                <div class="flex items-center justify-between p-2 rounded-2xl bg-[#FAF6F0] border border-stone-200/80 gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    ${renderItemVisual(item, 'w-10 h-10 shrink-0', true)}
                    <div class="min-w-0">
                      <p class="text-[11px] font-extrabold text-stone-800 truncate">${escapeHtml(ms.label)}</p>
                      <p class="text-[9px] text-stone-500 truncate">報酬：${escapeHtml(item ? item.name : '')}</p>
                    </div>
                  </div>
                  <button type="button" data-ms-count="${ms.count}" data-ms-reward="${ms.reward}" ${!reached || claimed || isParentView ? 'disabled' : ''} class="claim-ms-btn px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold shrink-0 ${claimed || isParentView ? 'bg-stone-200 text-stone-400' : reached ? 'bg-emerald-500 text-white' : 'bg-white border border-stone-200 text-stone-400'}">
                    ${claimed ? '受取済' : isParentView ? '子ども操作' : reached ? 'もらう！' : `あと${ms.count - state.user.totalLogs}回`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    /* ================= VIEW 5: FRIENDS VISIT & FURNITURE EXCHANGE ================= */
    function renderFriends() {
      const visiting = state.friends.find(f => f.id === state.visitingFriendId);

      if (visiting) {
        const offerItem = getItem(visiting.tradeOffer);
        const wantItem = getItem(visiting.tradeWant);
        const canTrade = (state.inventory[visiting.tradeWant] || 0) > 0;

        return `
          <div class="flex items-center justify-between">
            <button type="button" id="leaveFriendHomeBtn" class="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-xs font-extrabold text-stone-700">← フレンド一覧へ</button>
            <span class="text-xs font-black text-stone-800">${visiting.avatar} ${escapeHtml(visiting.name)}</span>
          </div>

          ${renderRoomStage({
            wallId: visiting.wall,
            floorId: visiting.floor,
            placedItems: visiting.items,
            interactive: false
          })}

          <section class="bg-white rounded-2xl p-3 border border-stone-200 space-y-2">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-xs font-black text-stone-800">${escapeHtml(visiting.tag)}</p>
                <p class="text-[10px] text-stone-500">おじゃましてます！いいねや感想を送ろう</p>
              </div>
              <button type="button" id="likeFriendBtn" class="px-3 py-1.5 rounded-full text-xs font-extrabold transition ${visiting.liked ? 'bg-pink-500 text-white' : 'bg-pink-50 border border-pink-200 text-pink-600'}">💖 ${visiting.likes}</button>
            </div>
            <div class="flex gap-1.5">
              <button type="button" data-gb-msg="おしゃれすぎる✨" class="gb-stamp-btn flex-1 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100 text-[10px] font-extrabold">✨ おしゃれ</button>
              <button type="button" data-gb-msg="マネしたいな🏡" class="gb-stamp-btn flex-1 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100 text-[10px] font-extrabold">🏡 マネしたい</button>
              <button type="button" data-gb-msg="ペットかわいい🐾" class="gb-stamp-btn flex-1 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100 text-[10px] font-extrabold">🐾 かわいい</button>
            </div>
            <div class="space-y-1 max-h-20 overflow-y-auto no-scrollbar pt-1">
              ${visiting.guestbook.map(g => `<p class="text-[10px] bg-[#FAF6F0] px-2.5 py-1 rounded-lg"><strong>${escapeHtml(g.who)}</strong>：${escapeHtml(g.msg)}</p>`).join('')}
            </div>
          </section>

          <section class="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl p-3.5 border border-emerald-200 space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-black text-stone-800">🔁 家具シール交換ポスト</h3>
              <button type="button" id="openCustomTradeBtn" class="text-[10px] font-extrabold text-emerald-700 underline">別の家具を提案</button>
            </div>
            <p class="text-[11px] text-stone-600">「${escapeHtml(visiting.tradeNote)}」</p>
            <div class="bg-white rounded-2xl p-2.5 border border-emerald-100 flex items-center justify-between">
              <div class="flex items-center gap-2">
                ${renderItemVisual(wantItem, 'w-11 h-11', true)}
                <div>
                  <p class="text-[9px] text-stone-400">あなたが渡す</p>
                  <p class="text-[11px] font-extrabold">${escapeHtml(wantItem.name)}</p>
                </div>
              </div>
              <span class="text-emerald-500 font-black text-base">⇄</span>
              <div class="flex items-center gap-2">
                ${renderItemVisual(offerItem, 'w-11 h-11', true)}
                <div>
                  <p class="text-[9px] text-stone-400">相手からもらう</p>
                  <p class="text-[11px] font-extrabold">${escapeHtml(offerItem.name)}</p>
                </div>
              </div>
            </div>
            <button type="button" id="executeFriendTradeBtn" ${!canTrade || isParentMode() ? 'disabled' : ''} class="w-full py-2 rounded-xl text-xs font-extrabold ${canTrade && !isParentMode() ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-xs' : 'bg-stone-200 text-stone-400'}">
              ${isParentMode() ? '🔒 親モード中は交換できません' : canTrade ? '🔁 この家具シールと交換する！' : `「${wantItem.name}」を持っていません`}
            </button>
          </section>
        `;
      }

      return `
        <section class="rounded-3xl p-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xs flex items-center justify-between gap-2">
          <div>
            <p class="text-xs font-black">🏡 自分のおうちを友達にシェア</p>
            <p class="text-[10px] text-emerald-50">招待リンクを送ると遊びに来てくれるよ！</p>
          </div>
          <button type="button" id="copyMyRoomLinkBtn" class="px-3 py-1.5 rounded-xl bg-white text-emerald-700 text-[10px] font-black shrink-0">リンクコピー</button>
        </section>

        <section class="space-y-2.5">
          <h3 class="text-xs font-black text-stone-700 px-0.5">友だちのおうちに遊びに行く</h3>
          ${state.friends.map(fr => {
            const offer = getItem(fr.tradeOffer);
            return `
              <div class="bg-white rounded-2xl p-3 border border-stone-200 shadow-xs flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shrink-0">${fr.avatar}</div>
                  <div class="min-w-0">
                    <p class="text-xs font-black text-stone-800 truncate">${escapeHtml(fr.name)}</p>
                    <p class="text-[10px] text-stone-500 truncate">${escapeHtml(fr.tag)} ・ 💖${fr.likes}</p>
                    <p class="text-[9px] font-bold text-emerald-700 mt-0.5 truncate">🔁 交換出し：${escapeHtml(offer ? offer.name : '')}</p>
                  </div>
                </div>
                <button type="button" data-visit-friend="${fr.id}" class="visit-friend-btn px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-extrabold shrink-0">遊びに行く</button>
              </div>
            `;
          }).join('')}
        </section>
      `;
    }

    function mountExpenseChart() {
      const canvas = document.getElementById('expenseChart');
      if (!canvas) return;
      if (expenseChartInstance) { expenseChartInstance.destroy(); expenseChartInstance = null; }
      const totals = {};
      state.transactions.filter(t => t.type === 'expense').forEach(t => {
        totals[t.category] = (totals[t.category] || 0) + Number(t.amount || 0);
      });
      const labels = Object.keys(totals);
      const data = Object.values(totals);
      if (labels.length === 0) { labels.push('支出なし'); data.push(1); }
      const colors = labels.map(l => (LEDGER_CATS[l] ? LEDGER_CATS[l].color : '#CBD5E1'));

      expenseChartInstance = new Chart(canvas.getContext('2d'), {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#FFFFFF' }] },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 10, weight: 'bold' } } } }
        }
      });
    }

    function openPinModal(titleText, onSuccess) {
      openModal(`
        <div class="text-center space-y-3">
          <div class="w-11 h-11 mx-auto rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center"><i data-lucide="lock" class="w-5 h-5"></i></div>
          <h3 class="text-sm font-black">${escapeHtml(titleText)}</h3>
          <p class="text-[11px] text-stone-500">4桁の親パスワードを入力してください（初期PIN：<strong>${escapeHtml(state.parentPin)}</strong>）</p>
          <form id="pinUnlockForm" class="space-y-3">
            <input type="password" id="pinUnlockInput" maxlength="4" inputmode="numeric" required placeholder="••••" class="w-full text-center tracking-[0.5em] text-lg font-black px-3 py-2 rounded-2xl border-2 border-indigo-200 focus:outline-none focus:border-indigo-500" />
            <div class="flex gap-2">
              <button type="button" id="closePinM" class="flex-1 py-2 rounded-xl bg-stone-100 text-stone-600 text-xs font-bold">キャンセル</button>
              <button type="submit" class="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">ロック解除</button>
            </div>
          </form>
        </div>
      `);
      document.getElementById('pinUnlockInput').focus();
      document.getElementById('closePinM').addEventListener('click', closeModal);
      document.getElementById('pinUnlockForm').addEventListener('submit', e => {
        e.preventDefault();
        if (document.getElementById('pinUnlockInput').value.trim() === state.parentPin) {
          closeModal();
          onSuccess();
        } else {
          showToast('パスワードが違います！', 'rose');
        }
      });
    }

    function openSettingsModal() {
      openModal(`
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-black">⚙️ 設定・親管理オプション</h3>
            <button type="button" id="closeSettingsM" class="text-stone-400 hover:text-stone-700 font-bold">✕</button>
          </div>

          <div class="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2">
            <div>
              <p class="text-[10px] font-bold text-emerald-700">保護者アプリ連携ID</p>
              <p class="text-xs font-black text-stone-800 font-mono">FAM-5284 / child_yui</p>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold">連携中</span>
          </div>

          <div class="p-3 rounded-2xl bg-[#FAF6F0] border border-amber-200 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div>
                <p class="text-xs font-black text-stone-800">🔒 親管理機能（オプション）</p>
                <p class="text-[10px] text-stone-500">ONにすると予算変更とお手伝い承認に親PINロックがかかります</p>
              </div>
              <button type="button" id="toggleParentManagedBtn" class="px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 transition ${state.parentManaged ? 'bg-indigo-600 text-white' : 'bg-stone-200 text-stone-600'}">
                ${state.parentManaged ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          ${state.parentManaged ? `
            <div class="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
              <p class="text-[11px] font-extrabold text-indigo-900">🔑 親パスワード（PIN）変更</p>
              <p class="text-[10px] text-indigo-700">現在のPIN：<strong>${escapeHtml(state.parentPin)}</strong></p>
              <form id="changePinForm" class="flex gap-1.5">
                <input type="text" id="newPinField" maxlength="4" pattern="\d{4}" required placeholder="新しい4桁" class="flex-1 min-w-0 px-3 py-1.5 rounded-xl border border-indigo-200 bg-white text-xs font-extrabold" />
                <button type="submit" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">変更</button>
              </form>
            </div>
          ` : ''}

          <button type="button" id="closeSettingsDone" class="w-full py-2 rounded-xl bg-stone-800 text-white text-xs font-extrabold">とじる</button>
        </div>
      `);
      document.getElementById('closeSettingsM').addEventListener('click', closeModal);
      document.getElementById('closeSettingsDone').addEventListener('click', closeModal);
      document.getElementById('toggleParentManagedBtn').addEventListener('click', () => {
        if (state.parentManaged) {
          // Turning OFF requires PIN lock!
          openPinModal('親管理をOFFにするにはPINが必要です', () => {
            state.parentManaged = false;
            state.mode = 'child';
            showToast('親管理機能をOFFにしました', 'slate');
            render();
          });
        } else {
          state.parentManaged = true;
          state.mode = 'child';
          closeModal();
          showToast('親管理ロックをONにしました🔒（初期PIN: 1234）', 'emerald');
          render();
        }
      });
      const changePinForm = document.getElementById('changePinForm');
      if (changePinForm) {
        changePinForm.addEventListener('submit', e => {
          e.preventDefault();
          const nextPin = document.getElementById('newPinField').value.trim();
          if (!/^\d{4}$/.test(nextPin)) { showToast('4桁の数字を入力してね', 'rose'); return; }
          openPinModal('PIN変更の確認（現在のPINを入力）', () => {
            state.parentPin = nextPin;
            showToast(`PINを ${nextPin} に変更しました！`, 'emerald');
            render();
          });
        });
      }
    }

    function render() {
      const pmWrap = document.getElementById('parentModeSwitchWrap');
      const mChildBtn = document.getElementById('modeChildBtn');
      const mParentBtn = document.getElementById('modeParentBtn');
      if (state.parentManaged) {
        pmWrap.classList.remove('hidden');
        pmWrap.classList.add('flex');
        if (state.mode === 'parent') {
          mParentBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-600 text-white transition';
          mChildBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold text-stone-700 transition';
        } else {
          mChildBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white transition';
          mParentBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold text-stone-700 transition';
        }
      } else {
        pmWrap.classList.add('hidden');
        pmWrap.classList.remove('flex');
      }
      document.getElementById('headerSub').textContent = state.parentManaged && state.mode === 'parent'
        ? `🔓 親モード ・ 残高 ¥${state.user.balance.toLocaleString()}`
        : `残高 ¥${state.user.balance.toLocaleString()} ・ ${state.user.points || 0}pt`;
      document.getElementById('headerTicketCount').textContent = state.user.tickets;
      const frameEl = document.querySelector('.iphone-frame');
      if (frameEl) frameEl.classList.toggle('dict-enabled', state.dictEnabled !== false);
      const dictBtn = document.getElementById('dictGuideBtn');
      const dictStateLbl = document.getElementById('headerDictState');
      if (dictBtn && dictStateLbl) {
        const enabled = state.dictEnabled !== false;
        dictStateLbl.textContent = enabled ? 'EN' : 'OFF';
        dictBtn.className = enabled
          ? 'px-2 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] font-extrabold flex items-center gap-1 shrink-0 transition hover:bg-emerald-100'
          : 'px-2 py-1 rounded-full bg-stone-100 border border-stone-300 text-stone-500 text-[10px] font-extrabold flex items-center gap-1 shrink-0 transition';
      }
      const dot = document.getElementById('rewardDot');
      if (hasClaimableReward()) dot.classList.remove('hidden');
      else dot.classList.add('hidden');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.tab === state.activeTab;
        btn.className = `nav-btn flex flex-col items-center justify-center py-1 rounded-xl transition relative ${active ? 'text-emerald-600 bg-emerald-50 font-extrabold' : 'text-stone-400 font-bold'}`;
      });

      const main = document.getElementById('mainContent');
      if (state.activeTab === 'home') { main.innerHTML = renderHome(); mountExpenseChart(); }
      else if (state.activeTab === 'ledger') {
        main.innerHTML = renderLedger();
        requestAnimationFrame(() => {
          const list = document.getElementById('chatMessageList');
          if (list) list.scrollTop = list.scrollHeight;
        });
      }
      else if (state.activeTab === 'room') main.innerHTML = renderMyRoom();
      else if (state.activeTab === 'rewards') main.innerHTML = renderRewards();
      else if (state.activeTab === 'friends') main.innerHTML = renderFriends();

      lucide.createIcons();
      bindEvents();
      saveState();
    }

    function commitChatTx(noteText, overrideUserMsg = null) {
      const s = ensureChatSession();
      const { type, category, amount, method } = s.draft;
      if (!type || !category || !amount || amount <= 0) return;
      const cleanNote = (noteText || '').trim();
      const finalNote = cleanNote || category;

      s.messages.push({ id: 'u_' + Date.now(), sender: 'user', text: overrideUserMsg || (cleanNote || 'メモなしで登録'), time: getTimeStr() });

      const txId = 'tx_' + Date.now();
      state.transactions.unshift({ id: txId, type, category, amount, method: method || '現金', note: finalNote, date: new Date().toISOString().slice(0, 10) });
      if (type === 'expense') state.user.balance = Math.max(0, state.user.balance - amount);
      else state.user.balance += amount;
      state.user.totalLogs += 1;
      state.user.tickets += 1;

      const meta = LEDGER_CATS[category] || LEDGER_CATS['その他'];
      s.messages.push({
        id: 'b_' + (Date.now() + 1),
        sender: 'bot',
        text: `記帳できたよ！累計 ${state.user.totalLogs} 回目✨\n家具ガチャ券を1枚プレゼント！`,
        time: getTimeStr(),
        receipt: { txId, undone: false, type, category, icon: meta.icon, amount, balanceAfter: state.user.balance }
      });
      s.step = 'done';
      showToast('記帳完了！家具ガチャ券＋1枚GET🎟️', 'emerald');
      render();
    }

    function bindRoomDrag() {
      if (isParentMode()) return;
      const canvas = document.getElementById('myRoomCanvas');
      if (!canvas) return;
      canvas.addEventListener('pointerdown', e => {
        const target = e.target.closest('.room-placed-item');
        if (!target) {
          if (state.selectedPlacedUid !== null) { state.selectedPlacedUid = null; render(); }
          return;
        }
        e.preventDefault();
        const uid = target.dataset.placedUid;
        const placed = state.room.placed.find(p => p.uid === uid);
        if (!placed) return;
        const startX = e.clientX;
        const startY = e.clientY;
        let moved = false;
        const rect = canvas.getBoundingClientRect();

        const onMove = ev => {
          const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (!moved && dist < 8) return;
          if (dictLongPressFired) return;
          moved = true;
          state.selectedPlacedUid = uid;
          placed.x = Math.round(Math.max(8, Math.min(92, ((ev.clientX - rect.left) / rect.width) * 100)));
          placed.y = Math.round(Math.max(16, Math.min(88, ((ev.clientY - rect.top) / rect.height) * 100)));
          target.style.left = placed.x + '%';
          target.style.top = placed.y + '%';
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (dictLongPressFired) return;
          state.selectedPlacedUid = uid;
          saveState();
          render();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    }

    function bindEvents() {
      // Home events
      const homeToLedgerBtn = document.getElementById('homeToLedgerBtn');
      if (homeToLedgerBtn) homeToLedgerBtn.addEventListener('click', () => { state.activeTab = 'ledger'; render(); });
      const homeToChoresBtn = document.getElementById('homeToChoresBtn');
      if (homeToChoresBtn) homeToChoresBtn.addEventListener('click', () => { state.activeTab = 'rewards'; state.rewardsSubTab = 'chores'; render(); });
      const homeToRoomBtn = document.getElementById('homeToRoomBtn');
      if (homeToRoomBtn) homeToRoomBtn.addEventListener('click', () => { state.activeTab = 'room'; render(); });
      const homeSeeAllTxBtn = document.getElementById('homeSeeAllTxBtn');
      if (homeSeeAllTxBtn) homeSeeAllTxBtn.addEventListener('click', () => { state.activeTab = 'ledger'; render(); });
      const editBudgetQuickBtn = document.getElementById('editBudgetQuickBtn');
      if (editBudgetQuickBtn) {
        editBudgetQuickBtn.addEventListener('click', () => {
          if (state.parentManaged && state.mode === 'child') {
            openPinModal('予算変更は親パスワードが必要です', () => {
              state.mode = 'parent';
              showToast('親モードに切り替えました！もう一度予算をタップしてね', 'emerald');
              render();
            });
            return;
          }
          openModal(`
            <h3 class="text-sm font-black mb-3">⚙️ 今月の予算を変更</h3>
            <form id="budgetQuickForm" class="space-y-3">
              <input type="number" id="budgetQuickInput" min="500" max="50000" step="100" value="${state.user.monthlyBudget}" class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-extrabold" />
              <div class="flex gap-2">
                <button type="button" id="closeBudgetQuick" class="flex-1 py-2 rounded-xl bg-stone-100 text-stone-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="flex-1 py-2 rounded-xl bg-emerald-500 text-white text-xs font-extrabold">保存</button>
              </div>
            </form>
          `);
          document.getElementById('closeBudgetQuick').addEventListener('click', closeModal);
          document.getElementById('budgetQuickForm').addEventListener('submit', e => {
            e.preventDefault();
            const v = parseInt(document.getElementById('budgetQuickInput').value, 10);
            if (v >= 500) { state.user.monthlyBudget = v; closeModal(); showToast(`予算を ¥${v.toLocaleString()} に変更しました`); render(); }
          });
        });
      }
      const openAddWishBtn = document.getElementById('openAddWishBtn');
      if (openAddWishBtn) {
        openAddWishBtn.addEventListener('click', () => {
          openModal(`
            <h3 class="text-sm font-black mb-3">🎯 ほしい物目標を追加</h3>
            <form id="addWishForm" class="space-y-2.5">
              <input type="text" id="wishName" required maxlength="24" placeholder="例: 推しグッズ" class="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold" />
              <input type="number" id="wishTarget" required min="100" max="100000" placeholder="目標金額 (例: 3000)" class="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold" />
              <div class="flex gap-2">
                <button type="button" id="closeWishM" class="flex-1 py-2 rounded-xl bg-stone-100 text-stone-600 text-xs font-bold">閉じる</button>
                <button type="submit" class="flex-1 py-2 rounded-xl bg-emerald-500 text-white text-xs font-extrabold">追加</button>
              </div>
            </form>
          `);
          document.getElementById('closeWishM').addEventListener('click', closeModal);
          document.getElementById('addWishForm').addEventListener('submit', e => {
            e.preventDefault();
            state.wishlists.push({ id: 'w_' + Date.now(), title: document.getElementById('wishName').value.trim(), target: parseInt(document.getElementById('wishTarget').value, 10) || 1000 });
            closeModal();
            showToast('目標を追加しました！');
            render();
          });
        });
      }
      document.querySelectorAll('.del-wish-btn').forEach(btn => btn.addEventListener('click', () => { state.wishlists = state.wishlists.filter(w => w.id !== btn.dataset.delWish); render(); }));
      const resetDemoBtn = document.getElementById('resetDemoBtn');
      if (resetDemoBtn) {
        resetDemoBtn.addEventListener('click', () => {
          state = JSON.parse(JSON.stringify(INITIAL_STATE));
          chatSession = null;
          showToast('テストデータを初期化しました', 'slate');
          render();
        });
      }

      // Room events & Catalog Modal
      const openCatalogModalBtn = document.getElementById('openCatalogModalBtn');
      if (openCatalogModalBtn) openCatalogModalBtn.addEventListener('click', () => openCatalogModal('all'));
      const openCatalogFromGachaBtn = document.getElementById('openCatalogFromGachaBtn');
      if (openCatalogFromGachaBtn) openCatalogFromGachaBtn.addEventListener('click', () => openCatalogModal('all'));
      bindRoomDrag();
      document.querySelectorAll('.room-cat-btn').forEach(btn => btn.addEventListener('click', () => { state.roomCatFilter = btn.dataset.roomCat; render(); }));
      document.querySelectorAll('.inv-item-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = getItem(btn.dataset.invItem);
          if (!item) return;
          if (item.cat === 'wall') { state.room.wall = item.id; showToast(`壁紙を「${item.name}」に変更しました！`); render(); }
          else if (item.cat === 'floor') { state.room.floor = item.id; showToast(`床を「${item.name}」に変更しました！`); render(); }
          else {
            const uid = 'p_' + Date.now();
            const isWallItem = item.id === 'decor_clock' || item.id === 'decor_curtain';
            state.room.placed.push({ uid, itemId: item.id, x: Math.round(25 + Math.random() * 50), y: isWallItem ? 26 : Math.round(54 + Math.random() * 26), flip: false, scale: 1 });
            state.selectedPlacedUid = uid;
            showToast(`「${item.name}」を置いたよ！ドラッグで移動できます`);
            render();
          }
        });
      });
      const flipSelectedBtn = document.getElementById('flipSelectedBtn');
      if (flipSelectedBtn) flipSelectedBtn.addEventListener('click', () => { const p = state.room.placed.find(x => x.uid === state.selectedPlacedUid); if (p) { p.flip = !p.flip; render(); } });
      const frontSelectedBtn = document.getElementById('frontSelectedBtn');
      if (frontSelectedBtn) frontSelectedBtn.addEventListener('click', () => { const idx = state.room.placed.findIndex(x => x.uid === state.selectedPlacedUid); if (idx >= 0) { const [it] = state.room.placed.splice(idx, 1); state.room.placed.push(it); render(); } });
      const removeSelectedBtn = document.getElementById('removeSelectedBtn');
      if (removeSelectedBtn) removeSelectedBtn.addEventListener('click', () => { state.room.placed = state.room.placed.filter(x => x.uid !== state.selectedPlacedUid); state.selectedPlacedUid = null; showToast('家具をしまいました', 'slate'); render(); });
      const applyStickerScale = pct => {
        const clamped = Math.max(60, Math.min(180, pct));
        const p = state.room.placed.find(x => x.uid === state.selectedPlacedUid);
        if (!p) return;
        p.scale = clamped / 100;
        const item = getItem(p.itemId);
        const w = Math.round(((item && item.w) || 64) * p.scale);
        const domEl = document.querySelector(`.room-placed-item[data-placed-uid="${p.uid}"]`);
        if (domEl) { domEl.style.width = w + 'px'; domEl.style.height = w + 'px'; }
        const lbl = document.getElementById('stickerSizeLabel');
        if (lbl) lbl.textContent = clamped + '%';
        const slider = document.getElementById('stickerSizeSlider');
        if (slider) slider.value = clamped;
        saveState();
      };
      const stickerSizeSlider = document.getElementById('stickerSizeSlider');
      if (stickerSizeSlider) stickerSizeSlider.addEventListener('input', e => applyStickerScale(parseInt(e.target.value, 10)));
      const sizeDownBtn = document.getElementById('sizeDownBtn');
      if (sizeDownBtn) sizeDownBtn.addEventListener('click', () => { const p = state.room.placed.find(x => x.uid === state.selectedPlacedUid); if (p) applyStickerScale(Math.round((p.scale || 1) * 100) - 10); });
      const sizeUpBtn = document.getElementById('sizeUpBtn');
      if (sizeUpBtn) sizeUpBtn.addEventListener('click', () => { const p = state.room.placed.find(x => x.uid === state.selectedPlacedUid); if (p) applyStickerScale(Math.round((p.scale || 1) * 100) + 10); });
      const goQuickLogFromRoom = document.getElementById('goQuickLogFromRoom');
      if (goQuickLogFromRoom) goQuickLogFromRoom.addEventListener('click', () => { state.activeTab = 'ledger'; render(); });

      // Chat Ledger events
      const chatResetBtn = document.getElementById('chatResetBtn');
      if (chatResetBtn) chatResetBtn.addEventListener('click', () => { chatSession = null; render(); });
      const chatContinueBtn = document.getElementById('chatContinueBtn');
      if (chatContinueBtn) chatContinueBtn.addEventListener('click', () => { const s = ensureChatSession(); s.step = 'type'; s.draft = { type: null, category: null, amount: null, method: '現金', note: '' }; s.messages.push({ id: 'b_' + Date.now(), sender: 'bot', text: '続けて記帳するね！「支出」か「収入」を選んでね。', time: getTimeStr() }); render(); });
      const chatBackBtn = document.getElementById('chatBackBtn');
      if (chatBackBtn) chatBackBtn.addEventListener('click', () => { const s = ensureChatSession(); const prev = { category: 'type', amount: 'category', method: 'amount', memo: 'method' }[s.step]; if (prev) { s.step = prev; render(); } });
      document.querySelectorAll('.chat-type-btn').forEach(btn => btn.addEventListener('click', () => { const s = ensureChatSession(); s.draft.type = btn.dataset.chatType; s.messages.push({ id: 'u_' + Date.now(), sender: 'user', text: s.draft.type === 'expense' ? '💸 支出（使った）' : '💴 収入（もらった）', time: getTimeStr() }); s.messages.push({ id: 'b_' + (Date.now() + 1), sender: 'bot', text: 'カテゴリを選んでね！', time: getTimeStr() }); s.step = 'category'; render(); }));
      document.querySelectorAll('.chat-preset-btn').forEach(btn => btn.addEventListener('click', () => { const qp = state.quickPresets.find(p => p.id === btn.dataset.presetId); if (!qp) return; const s = ensureChatSession(); s.draft = { type: qp.type, category: qp.category, amount: qp.amount, method: qp.method, note: qp.label }; commitChatTx(qp.label, `⚡ いつもの：${qp.icon} ${qp.label} ¥${qp.amount}`); }));
      document.querySelectorAll('.chat-cat-btn').forEach(btn => btn.addEventListener('click', () => { const s = ensureChatSession(); const cat = btn.dataset.chatCat; s.draft.category = cat; s.messages.push({ id: 'u_' + Date.now(), sender: 'user', text: `${LEDGER_CATS[cat].icon} ${cat}`, time: getTimeStr() }); s.messages.push({ id: 'b_' + (Date.now() + 1), sender: 'bot', text: 'いくらだった？ボタンか数字で入力してね。', time: getTimeStr() }); s.step = 'amount'; render(); }));
      const pushAmount = amt => { if (!amt || amt <= 0) { showToast('1円以上を入力してね', 'rose'); return; } const s = ensureChatSession(); s.draft.amount = amt; s.messages.push({ id: 'u_' + Date.now(), sender: 'user', text: `¥${amt.toLocaleString()}`, time: getTimeStr() }); s.messages.push({ id: 'b_' + (Date.now() + 1), sender: 'bot', text: '支払い方法を選んでね。', time: getTimeStr() }); s.step = 'method'; render(); };
      document.querySelectorAll('.chat-amt-btn').forEach(btn => btn.addEventListener('click', () => pushAmount(parseInt(btn.dataset.chatAmt, 10))));
      document.querySelectorAll('.chat-method-btn').forEach(btn => btn.addEventListener('click', () => { const s = ensureChatSession(); s.draft.method = btn.dataset.chatMethod; s.messages.push({ id: 'u_' + Date.now(), sender: 'user', text: btn.dataset.chatMethod, time: getTimeStr() }); s.messages.push({ id: 'b_' + (Date.now() + 1), sender: 'bot', text: 'メモがあれば入力して送信（スキップもOK）！', time: getTimeStr() }); s.step = 'memo'; render(); }));
      const chatSkipMemoBtn = document.getElementById('chatSkipMemoBtn');
      if (chatSkipMemoBtn) chatSkipMemoBtn.addEventListener('click', () => commitChatTx(''));
      const chatInputForm = document.getElementById('chatInputForm');
      if (chatInputForm) chatInputForm.addEventListener('submit', e => { e.preventDefault(); const inp = document.getElementById('chatTextInput'); if (!inp || inp.disabled) return; const s = ensureChatSession(); if (s.step === 'amount') pushAmount(parseInt(inp.value, 10)); else if (s.step === 'memo') commitChatTx(inp.value); });
      document.querySelectorAll('.undo-receipt-btn').forEach(btn => btn.addEventListener('click', () => { const tx = state.transactions.find(t => t.id === btn.dataset.undoTx); if (tx) { if (tx.type === 'expense') state.user.balance += Number(tx.amount); else state.user.balance = Math.max(0, state.user.balance - Number(tx.amount)); state.transactions = state.transactions.filter(t => t.id !== tx.id); } const msg = ensureChatSession().messages.find(m => m.id === btn.dataset.undoMsg); if (msg && msg.receipt) msg.receipt.undone = true; showToast('直前の記帳を取り消しました', 'slate'); render(); }));
      document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => { state.ledgerFilter = btn.dataset.filter; render(); }));
      document.querySelectorAll('.del-tx-btn').forEach(btn => btn.addEventListener('click', () => { const tx = state.transactions.find(t => t.id === btn.dataset.delTx); if (!tx) return; if (tx.type === 'expense') state.user.balance += Number(tx.amount); else state.user.balance = Math.max(0, state.user.balance - Number(tx.amount)); state.transactions = state.transactions.filter(t => t.id !== tx.id); showToast('履歴を削除しました', 'slate'); render(); }));

      // Rewards Sub-tab & Chores events
      document.querySelectorAll('.rw-tab-btn').forEach(btn => btn.addEventListener('click', () => { state.rewardsSubTab = btn.dataset.rwTab; render(); }));
      const unlockParentFromChoresBtn = document.getElementById('unlockParentFromChoresBtn');
      if (unlockParentFromChoresBtn) {
        unlockParentFromChoresBtn.addEventListener('click', () => {
          openPinModal('親モード・ロック解除', () => { state.mode = 'parent'; showToast('親モードに切り替えました！', 'emerald'); render(); });
        });
      }
      const openSettingsFromChoresBtn = document.getElementById('openSettingsFromChoresBtn');
      if (openSettingsFromChoresBtn) openSettingsFromChoresBtn.addEventListener('click', openSettingsModal);

      const exchangePtBtn = document.getElementById('exchangePtBtn');
      if (exchangePtBtn) {
        exchangePtBtn.addEventListener('click', () => {
          if ((state.user.points || 0) < 50) return;
          state.user.points -= 50;
          state.user.balance += 50;
          state.transactions.unshift({ id: 'tx_' + Date.now(), type: 'income', category: 'お小遣い・臨時', amount: 50, method: '現金', note: 'お手伝い50pt換金', date: new Date().toISOString().slice(0, 10) });
          showToast('50pt を ¥50 のおこづかいに換金しました！', 'emerald');
          render();
        });
      }
      const addChoreForm = document.getElementById('addChoreForm');
      if (addChoreForm) {
        addChoreForm.addEventListener('submit', e => {
          e.preventDefault();
          const title = document.getElementById('newChoreTitle').value.trim();
          const reward = parseInt(document.getElementById('newChoreReward').value, 10);
          const unit = document.getElementById('newChoreUnit').value;
          if (!title || !reward) return;
          state.chores.unshift({ id: 'ch_' + Date.now(), title, reward, unit, status: 'available' });
          showToast(`お手伝い「${title}」を追加しました！`, 'emerald');
          render();
        });
      }
      document.querySelectorAll('.chore-done-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = state.chores.find(c => c.id === btn.dataset.choreDone);
          if (!ch) return;
          ch.status = 'pending';
          showToast(state.parentManaged ? '親に確認をおくりました！' : '完了マークをつけました！承認で報酬GET', 'amber');
          render();
        });
      });
      document.querySelectorAll('.chore-approve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = state.chores.find(c => c.id === btn.dataset.choreApprove);
          if (!ch) return;
          ch.status = 'approved';
          state.user.tickets += 1;
          if (ch.unit === 'yen') {
            state.user.balance += ch.reward;
            state.transactions.unshift({ id: 'tx_' + Date.now(), type: 'income', category: 'お小遣い・臨時', amount: ch.reward, method: '現金', note: `お手伝い：${ch.title}`, date: new Date().toISOString().slice(0, 10) });
            showToast(`承認完了！おこづかい +¥${ch.reward} & ガチャ券+1🎉`, 'emerald');
          } else {
            state.user.points = (state.user.points || 0) + ch.reward;
            showToast(`承認完了！+${ch.reward}pt & ガチャ券+1🎉`, 'emerald');
          }
          if (typeof confetti === 'function') confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
          render();
        });
      });
      document.querySelectorAll('.chore-reset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = state.chores.find(c => c.id === btn.dataset.choreReset);
          if (ch) { ch.status = 'available'; render(); }
        });
      });

      // Rewards & Gacha events
      document.querySelectorAll('.gacha-series-btn').forEach(btn => btn.addEventListener('click', () => { state.gachaSeries = btn.dataset.gachaSeries; render(); }));
      const runGacha = count => {
        if (isParentMode()) { showToast('親モード中はガチャ券を使用できません🔒', 'rose'); return; }
        if (state.user.tickets < count || state.gachaSpinning) return;
        state.user.tickets -= count;
        state.gachaSpinning = true;
        render();
        setTimeout(() => {
          const pool = state.gachaSeries === 'cafe'
            ? FURNITURE_CATALOG.filter(i => ['wall', 'floor', 'sofa', 'table', 'lamp', 'dish'].includes(i.cat))
            : FURNITURE_CATALOG.filter(i => ['pet', 'decor', 'wall', 'floor', 'sofa'].includes(i.cat));
          const picks = [];
          for (let i = 0; i < count; i++) {
            const sub = (count >= 5 && i === count - 1)
              ? pool.filter(x => x.rarity === 'SR' || x.rarity === 'SSR')
              : pool;
            const safePool = sub.length ? sub : pool;
            picks.push(safePool[Math.floor(Math.random() * safePool.length)].id);
          }
          state.gachaSpinning = false;
          awardFurniture(picks, `🎁 造景家具ガチャ（${count}連！）`, '新しい白フチ家具シールをGET！マイルームに飾ろう♪');
        }, 600);
      };
      const pull1 = document.getElementById('pullFurniture1Btn');
      if (pull1) pull1.addEventListener('click', () => runGacha(1));
      const pull5 = document.getElementById('pullFurniture5Btn');
      if (pull5) pull5.addEventListener('click', () => runGacha(5));
      const pullAll = document.getElementById('pullFurnitureAllBtn');
      if (pullAll) pullAll.addEventListener('click', () => { if (state.user.tickets > 0) runGacha(state.user.tickets); });

      const claimDailyLoginBtn = document.getElementById('claimDailyLoginBtn');
      if (claimDailyLoginBtn) {
        claimDailyLoginBtn.addEventListener('click', () => {
          if (state.user.loggedInToday) return;
          state.user.loggedInToday = true;
          state.user.streakDays = state.user.streakDays >= 7 ? 1 : state.user.streakDays + 1;
          const dayMap = { 1: { reward: 'dish_cake' }, 2: { ticket: 1 }, 3: { reward: 'wall_brick' }, 4: { reward: 'decor_bear' }, 5: { ticket: 2 }, 6: { reward: 'decor_curtain' }, 7: { reward: 'pet_shiba' } };
          const bonus = dayMap[state.user.streakDays] || { ticket: 1 };
          if (bonus.reward) awardFurniture([bonus.reward], `📅 連続 ${state.user.streakDays}日目 ログイン報酬！`, '毎日ログインしてマイルームを豪華にしよう！');
          else { state.user.tickets += bonus.ticket; showToast(`連続${state.user.streakDays}日目！ガチャ券 +${bonus.ticket}枚GET🎟️`, 'amber'); render(); }
        });
      }
      document.querySelectorAll('.claim-ms-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = parseInt(btn.dataset.msCount, 10);
          const rewardId = btn.dataset.msReward;
          if (state.claimedLogMilestones.includes(c) || state.user.totalLogs < c) return;
          state.claimedLogMilestones.push(c);
          awardFurniture([rewardId], `📝 累計 ${c}回記帳ボーナス！`, 'コツコツ記帳のごほうび家具シールだよ！');
        });
      });

      // Friends Visit & Trade events
      const copyMyRoomLinkBtn = document.getElementById('copyMyRoomLinkBtn');
      if (copyMyRoomLinkBtn) copyMyRoomLinkBtn.addEventListener('click', () => copyText('https://paircents.app/room/YUI-5284').then(() => showToast('マイルーム招待リンクをコピーしました！🏡', 'emerald')));
      document.querySelectorAll('.visit-friend-btn').forEach(btn => btn.addEventListener('click', () => { state.visitingFriendId = btn.dataset.visitFriend; render(); }));
      const leaveFriendHomeBtn = document.getElementById('leaveFriendHomeBtn');
      if (leaveFriendHomeBtn) leaveFriendHomeBtn.addEventListener('click', () => { state.visitingFriendId = null; render(); });
      const likeFriendBtn = document.getElementById('likeFriendBtn');
      if (likeFriendBtn) likeFriendBtn.addEventListener('click', () => { const fr = state.friends.find(f => f.id === state.visitingFriendId); if (!fr || fr.liked) return; fr.liked = true; fr.likes += 1; if (typeof confetti === 'function') confetti({ particleCount: 35, spread: 50, origin: { y: 0.6 } }); showToast(`${fr.name}にいいね！を送りました💖`, 'pink'); render(); });
      document.querySelectorAll('.gb-stamp-btn').forEach(btn => btn.addEventListener('click', () => { const fr = state.friends.find(f => f.id === state.visitingFriendId); if (!fr) return; fr.guestbook.unshift({ who: state.user.name, msg: btn.dataset.gbMsg }); showToast('あしあとメッセージを残しました！'); render(); }));
      const executeFriendTradeBtn = document.getElementById('executeFriendTradeBtn');
      if (executeFriendTradeBtn) executeFriendTradeBtn.addEventListener('click', () => { const fr = state.friends.find(f => f.id === state.visitingFriendId); if (!fr || (state.inventory[fr.tradeWant] || 0) <= 0) return; state.inventory[fr.tradeWant] -= 1; awardFurniture([fr.tradeOffer], `🔁 ${fr.name}と家具交換成立！`, 'もらった造景シールをマイルームに飾ってみよう！'); });
      const openCustomTradeBtn = document.getElementById('openCustomTradeBtn');
      if (openCustomTradeBtn) {
        openCustomTradeBtn.addEventListener('click', () => {
          const fr = state.friends.find(f => f.id === state.visitingFriendId);
          if (!fr) return;
          const myOwned = FURNITURE_CATALOG.filter(it => (state.inventory[it.id] || 0) > 0);
          openModal(`
            <h3 class="text-sm font-black mb-2">🔁 渡す家具シールを選ぶ</h3>
            <p class="text-[11px] text-stone-500 mb-3">${escapeHtml(fr.name)}の「${escapeHtml(getItem(fr.tradeOffer).name)}」と交換提案します。</p>
            <div class="grid grid-cols-3 gap-2 max-h-56 overflow-y-auto no-scrollbar mb-3">
              ${myOwned.map(it => `
                <button type="button" data-offer-mine="${it.id}" class="offer-mine-btn p-2 rounded-2xl bg-[#FAF6F0] border border-stone-200 hover:border-emerald-400 flex flex-col items-center">
                  ${renderItemVisual(it, 'w-11 h-11', true)}
                  <p class="text-[9px] font-extrabold truncate w-full mt-1">${escapeHtml(it.name)}</p>
                </button>
              `).join('')}
            </div>
            <button type="button" id="closeCustomTrade" class="w-full py-2 rounded-xl bg-stone-100 text-stone-600 text-xs font-bold">キャンセル</button>
          `);
          document.getElementById('closeCustomTrade').addEventListener('click', closeModal);
          document.querySelectorAll('.offer-mine-btn').forEach(b => b.addEventListener('click', () => { const giveId = b.dataset.offerMine; if ((state.inventory[giveId] || 0) <= 0) return; state.inventory[giveId] -= 1; closeModal(); awardFurniture([fr.tradeOffer], `🔁 交換リクエスト成立！`, `${fr.name}がOKしてくれたよ！`); }));
        });
      }
    }

    document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => { state.activeTab = btn.dataset.tab; render(); }));
    document.getElementById('quickTicketBtn').addEventListener('click', () => {
      if (isParentMode()) { showToast('親モード中はガチャ券を使用できません🔒', 'slate'); return; }
      state.activeTab = 'rewards'; state.rewardsSubTab = 'gacha'; render();
    });
    document.getElementById('openSettingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('modeChildBtn').addEventListener('click', () => { state.mode = 'child'; render(); });
    document.getElementById('modeParentBtn').addEventListener('click', () => {
      if (state.mode === 'parent') return;
      openPinModal('親モード・パスワード入力', () => {
        state.mode = 'parent';
        showToast('親モードに切り替えました🔓', 'emerald');
        render();
      });
    });
    /* ================= LONG-PRESS ENGLISH DICTIONARY POPOVER (附属英語ミニ辞書) ================= */
    const ITEM_DICT = {
      // Wallpapers
      wall_cream: { en: 'cream wallpaper', ipa: '/kriːm ˈwɔːlˌpeɪ.pər/', kana: 'クリーム ウォールペーパー', pos: '名詞', meaning: 'やさしいクリーム色のストライプ壁紙。お部屋があたたかい雰囲気になるよ。', exampleEn: 'My room has warm cream wallpaper.', exampleJa: 'わたしの部屋はあたたかいクリーム色の壁紙だよ。' },
      wall_mint: { en: 'mint polka-dot wallpaper', ipa: '/mɪnt ˈpoʊl.kə dɑːt ˈwɔːlˌpeɪ.pər/', kana: 'ミント ポルカドット ウォールペーパー', pos: '名詞', meaning: 'さわやかなミント色に水玉もよう（polka-dot）の壁紙。', exampleEn: 'I chose mint polka-dot wallpaper for my room.', exampleJa: '部屋にミントの水玉壁紙を選んだよ。' },
      wall_sakura: { en: 'cherry blossom wallpaper', ipa: '/ˈtʃer.i ˈblɑː.səm ˈwɔːlˌpeɪ.pər/', kana: 'チェリー ブロッサム ウォールペーパー', pos: '名詞', meaning: 'さくら色のチェック柄の壁紙。春らしくてかわいいね。', exampleEn: 'The cherry blossom wallpaper looks so pretty.', exampleJa: 'さくら色の壁紙がとってもかわいいね。' },
      wall_star: { en: 'starry night wallpaper', ipa: '/ˈstɑːr.i naɪt ˈwɔːlˌpeɪ.pər/', kana: 'スターリー ナイト ウォールペーパー', pos: '名詞', meaning: '星がいっぱい光る夜空（starry night）の壁紙。', exampleEn: 'I love this starry night wallpaper.', exampleJa: 'この夜空の壁紙が大好きなんだ。' },
      wall_brick: { en: 'brick wallpaper', ipa: '/brɪk ˈwɔːlˌpeɪ.pər/', kana: 'ブリック ウォールペーパー', pos: '名詞', meaning: 'おしゃれなカフェみたいなレンガ（brick）柄の壁紙。', exampleEn: 'The brick wallpaper makes my room look like a cafe.', exampleJa: 'レンガの壁紙で部屋がカフェみたいになるよ。' },
      wall_lavender: { en: 'lavender wallpaper', ipa: '/ˈlæv.ən.dər ˈwɔːlˌpeɪ.pər/', kana: 'ラベンダー ウォールペーパー', pos: '名詞', meaning: 'おちついたうす紫（lavender）の壁紙。', exampleEn: 'Lavender wallpaper feels very relaxing.', exampleJa: 'ラベンダー色の壁紙はとてもリラックスできるよ。' },
      wall_sky: { en: 'blue sky wallpaper', ipa: '/bluː skaɪ ˈwɔːlˌpeɪ.pər/', kana: 'ブルー スカイ ウォールペーパー', pos: '名詞', meaning: '晴れわたった青空（blue sky）の壁紙。', exampleEn: 'The blue sky wallpaper brightens the whole room.', exampleJa: '青空の壁紙が部屋全体を明るくするよ。' },
      wall_peach: { en: 'peach striped wallpaper', ipa: '/piːtʃ straɪpt ˈwɔːlˌpeɪ.pər/', kana: 'ピーチ ストライプト ウォールペーパー', pos: '名詞', meaning: 'もも色のしまもよう（striped）の壁紙。', exampleEn: 'The peach striped wallpaper is cute and bright.', exampleJa: 'ピーチのボーダー壁紙はかわいくて明るいね。' },
      wall_lemon: { en: 'lemon dot wallpaper', ipa: '/ˈlem.ən dɑːt ˈwɔːlˌpeɪ.pər/', kana: 'レモン ドット ウォールペーパー', pos: '名詞', meaning: '元気なレモン色のドット柄壁紙。', exampleEn: 'Lemon dot wallpaper gives me energy every morning.', exampleJa: 'レモンドットの壁紙は毎朝元気をくれるよ。' },
      wall_forest: { en: 'forest wallpaper', ipa: '/ˈfɔːr.ɪst ˈwɔːlˌpeɪ.pər/', kana: 'フォレスト ウォールペーパー', pos: '名詞', meaning: '森（forest）の葉っぱをイメージしたみどりの壁紙。', exampleEn: 'The forest wallpaper feels fresh and calm.', exampleJa: '森の壁紙はさわやかで落ち着くよ。' },
      wall_denim: { en: 'denim wallpaper', ipa: '/ˈden.ɪm ˈwɔːlˌpeɪ.pər/', kana: 'デニム ウォールペーパー', pos: '名詞', meaning: 'ジーンズみたいなデニム生地風のクールな壁紙。', exampleEn: 'Denim wallpaper matches my guitar well.', exampleJa: 'デニムの壁紙はギターによく合うよ。' },
      wall_cork: { en: 'cork board wall', ipa: '/kɔːrk bɔːrd wɔːl/', kana: 'コルク ボード ウォール', pos: '名詞', meaning: 'メモや写真をピンでとめられるコルクボード風の壁。', exampleEn: 'I can pin photos on the cork board wall.', exampleJa: 'コルクボードの壁に写真をはれるよ。' },
      wall_sunset: { en: 'sunset wallpaper', ipa: '/ˈsʌn.set ˈwɔːlˌpeɪ.pər/', kana: 'サンセット ウォールペーパー', pos: '名詞', meaning: '夕焼け（sunset）のオレンジとピンクのグラデーション壁紙。', exampleEn: 'The sunset wallpaper has beautiful warm colors.', exampleJa: '夕焼けの壁紙はきれいなあたたかい色だね。' },
      wall_pastel: { en: 'pastel rainbow wall', ipa: '/pæˈstel ˈreɪn.boʊ wɔːl/', kana: 'パステル レインボー ウォール', pos: '名詞', meaning: 'ゆめかわなパステル色の虹（rainbow）みたいな壁紙。', exampleEn: 'My pastel rainbow wall looks like a dream!', exampleJa: 'パステルの壁は夢みたいだね！' },
      // Floors
      floor_wood: { en: 'wooden floor', ipa: '/ˈwʊd.ən flɔːr/', kana: 'ウドゥン フロア', pos: '名詞', meaning: '自然な木目（wooden）のあたたかいフローリング床。', exampleEn: 'The wooden floor matches any furniture.', exampleJa: '木の床はどんな家具にも合うよ。' },
      floor_honey: { en: 'honey tile floor', ipa: '/ˈhʌn.i taɪl flɔːr/', kana: 'ハニー タイル フロア', pos: '名詞', meaning: 'はちみつ色のタイル（tile）をしきつめた床。', exampleEn: 'The honey tile floor looks sweet and cozy.', exampleJa: 'ハニータイルの床は甘くて居心地よさそう。' },
      floor_pink: { en: 'pink rug', ipa: '/pɪŋk rʌɡ/', kana: 'ピンク ラグ', pos: '名詞', meaning: 'ピンク色のふわふわしたじゅうたん（rug）。', exampleEn: 'My cat likes sleeping on the pink rug.', exampleJa: 'ネコがピンクのラグの上で寝るのが好きなんだ。' },
      floor_mint: { en: 'mint floor', ipa: '/mɪnt flɔːr/', kana: 'ミント フロア', pos: '名詞', meaning: '北欧風のさわやかなミントグリーンの床。', exampleEn: 'This mint floor makes the room feel cool.', exampleJa: 'このミントの床は部屋をすずしく見せるよ。' },
      floor_checker: { en: 'checkered floor', ipa: '/ˈtʃek.ərd flɔːr/', kana: 'チェッカード フロア', pos: '名詞', meaning: '白とグレーの市松もよう（checkered）のレトロな床。', exampleEn: 'The checkered floor looks like a retro diner.', exampleJa: 'チェックの床はレトロなカフェみたいだね。' },
      floor_tatami: { en: 'tatami mat', ipa: '/təˈtɑː.mi mæt/', kana: 'タタミ マット', pos: '名詞', meaning: '日本の伝統的な「たたみ」。英語でもそのまま tatami と言うよ！', exampleEn: 'Sitting on a tatami mat is very comfortable.', exampleJa: 'たたみの上に座るととても気持ちいいよ。' },
      floor_marble: { en: 'marble floor', ipa: '/ˈmɑːr.bəl flɔːr/', kana: 'マーブル フロア', pos: '名詞', meaning: 'つやつやした大理石（marble）の高級感ある白い床。', exampleEn: 'The white marble floor shines brightly.', exampleJa: '白い大理石の床がキラキラ光っているよ。' },
      floor_grass: { en: 'grass rug', ipa: '/ɡræs rʌɡ/', kana: 'グラス ラグ', pos: '名詞', meaning: '公園の芝生（grass）みたいにふかふかした緑のラグ。', exampleEn: 'It feels like a picnic on this grass rug!', exampleJa: 'この芝生ラグの上だとピクニック気分だね！' },
      floor_darkwood: { en: 'dark wood floor', ipa: '/dɑːrk wʊd flɔːr/', kana: 'ダーク ウッド フロア', pos: '名詞', meaning: 'こげ茶色の大人っぽい木（dark wood）の床。', exampleEn: 'The dark wood floor makes the room look stylish.', exampleJa: 'ダークウッドの床は部屋をおしゃれに見せるよ。' },
      floor_terracotta: { en: 'terracotta tile', ipa: '/ˌter.əˈkɑː.tə taɪl/', kana: 'テラコッタ タイル', pos: '名詞', meaning: '素焼きのレンガ色をした南欧風のタイル床。', exampleEn: 'Terracotta tiles look great with plants.', exampleJa: 'テラコッタタイルは植物とよく合うよ。' },
      floor_star_rug: { en: 'starry rug', ipa: '/ˈstɑːr.i rʌɡ/', kana: 'スターリー ラグ', pos: '名詞', meaning: '夜空に星がちらばったデザインのラグマット。', exampleEn: 'Look at all the golden stars on my starry rug.', exampleJa: '星柄ラグの金色の星を見て！' },
      floor_cream_rug: { en: 'fluffy cream rug', ipa: '/ˈflʌf.i kriːm rʌɡ/', kana: 'フラッフィー クリーム ラグ', pos: '名詞', meaning: '雲みたいにふわふわ（fluffy）なクリーム色の床ラグ。', exampleEn: 'This fluffy cream rug is super soft.', exampleJa: 'このクリーム色のふわふわラグはすごくやわらかいよ。' },
      // Sofas & Beds
      sofa_cream: { en: 'sofa', ipa: '/ˈsoʊ.fə/', kana: 'ソファ', pos: '名詞', meaning: 'ゆったり座れるやわらかい長イス。couch（カウチ）とも言うよ。', exampleEn: 'I like to read books on the soft sofa.', exampleJa: 'やわらかいソファで本を読むのが好きだよ。' },
      bed_wood: { en: 'wooden bed', ipa: '/ˈwʊd.ən bed/', kana: 'ウドゥン ベッド', pos: '名詞', meaning: '木でできた大きなベッド。ぐっすり眠れそうだね。', exampleEn: 'I go to bed at nine every night.', exampleJa: '毎晩9時にベッドに入って寝るよ。' },
      cushion_white: { en: 'cushion', ipa: '/ˈkʊʃ.ən/', kana: 'クッション', pos: '名詞', meaning: 'ソファや床に置くやわらかいクッション。pillow（まくら）の仲間だよ。', exampleEn: 'This white cushion is soft like a cloud.', exampleJa: 'この白いクッションは雲みたいにやわらかいよ。' },
      decor_tent: { en: 'indoor tent', ipa: '/ˈɪn.dɔːr tent/', kana: 'インドアー テント', pos: '名詞', meaning: 'お部屋の中で秘密基地みたいにあそべるテント（tent）。', exampleEn: 'Let us play inside the indoor tent!', exampleJa: 'おうちテントの中で遊ぼうよ！' },
      // Tables, Chairs & Storage
      table_wood: { en: 'wooden table', ipa: '/ˈwʊd.ən ˈteɪ.bəl/', kana: 'ウドゥン テーブル', pos: '名詞', meaning: 'お茶やお菓子を置ける木のテーブル。', exampleEn: 'Put the teacup on the wooden table.', exampleJa: 'ティーカップを木のテーブルに置いてね。' },
      desk_chair: { en: 'desk and chair', ipa: '/desk ænd tʃer/', kana: 'デスク アンド チェア', pos: '名詞', meaning: '勉強やお絵かきをするための机（desk）とイス（chair）。', exampleEn: 'I do my homework at my desk every day.', exampleJa: '毎日自分の机で宿題をしているよ。' },
      chair_office: { en: 'study chair', ipa: '/ˈstʌd.i tʃer/', kana: 'スタディ チェア', pos: '名詞', meaning: 'コロコロ動く勉強用のイス（chair）。', exampleEn: 'This study chair is easy to sit in.', exampleJa: 'この勉強チェアは座りやすいよ。' },
      chest_drawer: { en: 'chest of drawers', ipa: '/tʃest əv drɔːrz/', kana: 'チェスト オブ ドロワーズ', pos: '名詞', meaning: '引き出し（drawers）がたくさんついた収納タンス。', exampleEn: 'I keep my clothes in the chest of drawers.', exampleJa: '洋服をタンスにしまっているよ。' },
      bookshelf: { en: 'bookshelf', ipa: '/ˈbʊk.ʃelf/', kana: 'ブックシェルフ', pos: '名詞', meaning: '本やマンガをならべてしまえる本棚（book + shelf）。', exampleEn: 'My bookshelf is full of comic books.', exampleJa: 'わたしの本棚はマンガでいっぱいだよ。' },
      app_laptop: { en: 'laptop', ipa: '/ˈlæp.tɑːp/', kana: 'ラップトップ', pos: '名詞', meaning: 'もちはこびできるノートパソコン。ひざ（lap）の上（top）に置けるからだよ！', exampleEn: 'I use a laptop to learn programming.', exampleJa: 'プログラミングを学ぶためにノートパソコンを使うよ。' },
      // Lamps
      lamp_floor: { en: 'floor lamp', ipa: '/flɔːr læmp/', kana: 'フロア ランプ', pos: '名詞', meaning: '床に直接立ててお部屋を照らす背の高いランプ。', exampleEn: 'Turn on the floor lamp when it gets dark.', exampleJa: '暗くなったらフロアランプをつけてね。' },
      lamp_desk: { en: 'desk lamp', ipa: '/desk læmp/', kana: 'デスク ランプ', pos: '名詞', meaning: '机の上を明るく照らしてくれる電気スタンド。', exampleEn: 'My orange desk lamp helps me study at night.', exampleJa: 'オレンジの電気スタンドは夜の勉強に役立つよ。' },
      lamp_chandelier: { en: 'chandelier', ipa: '/ˌʃæn.dəˈlɪr/', kana: 'シャンデリア', pos: '名詞', meaning: '天井からつるすキラキラ豪華な照明。お城みたいだね！', exampleEn: 'The chandelier sparkles like diamonds.', exampleJa: 'シャンデリアが宝石みたいにキラキラしているよ。' },
      // Tableware & Cafe
      dish_tea: { en: 'tea set', ipa: '/tiː set/', kana: 'ティー セット', pos: '名詞', meaning: 'ティーポットとカップの紅茶セット。', exampleEn: 'Would you like a cup of tea?', exampleJa: '紅茶を1杯いかがですか？' },
      dish_cake: { en: 'shortcake', ipa: '/ˈʃɔːrt.keɪk/', kana: 'ショートケーキ', pos: '名詞', meaning: 'いちごがのったふわふわのショートケーキ。', exampleEn: 'Strawberry shortcake is my favorite sweet.', exampleJa: 'いちごのショートケーキが一番好きなスイーツだよ。' },
      dish_pancake: { en: 'pancakes', ipa: '/ˈpæn.keɪks/', kana: 'パンケイクス', pos: '名詞', meaning: 'フライパン（pan）で焼く甘いケーキだから pancake と言うよ！', exampleEn: 'I ate three fluffy pancakes for breakfast.', exampleJa: '朝ごはんにふわふわの3段パンケーキを食べたよ。' },
      dish_cookie: { en: 'cookies', ipa: '/ˈkʊk.iz/', kana: 'クッキーズ', pos: '名詞', meaning: 'サクサクした焼きたてのクッキー。イギリス英語では biscuit とも言うよ。', exampleEn: 'These freshly baked cookies smell amazing!', exampleJa: 'この焼きたてクッキー、すごくいいにおい！' },
      dish_cupcake: { en: 'cupcake', ipa: '/ˈkʌp.keɪk/', kana: 'カップケイク', pos: '名詞', meaning: '小さなカップに入ったクリームたっぷりのケーキ。', exampleEn: 'She decorated the cupcake with a strawberry.', exampleJa: '彼女はいちごでカップケーキをかざったよ。' },
      dish_melonsoda: { en: 'melon soda float', ipa: '/ˈmel.ən ˈsoʊ.də floʊt/', kana: 'メロン ソーダ フロート', pos: '名詞', meaning: 'アイスが浮かんだ（float）シュワシュワのクリームソーダ。', exampleEn: 'I ordered a cold melon soda float at the cafe.', exampleJa: 'カフェで冷たいクリームソーダをたのんだよ。' },
      dish_mug: { en: 'mug', ipa: '/mʌɡ/', kana: 'マグ', pos: '名詞', meaning: '取っ手がついた大きめのマグカップ。', exampleEn: 'I drink hot cocoa from my white mug.', exampleJa: '白いマグカップでホットココアを飲むよ。' },
      dish_icecream: { en: 'chocolate ice cream', ipa: '/ˈtʃɑːk.lət aɪs kriːm/', kana: 'チョコレート アイス クリーム', pos: '名詞', meaning: '甘くて冷たいチョコレート味のアイスクリーム。', exampleEn: 'Chocolate ice cream tastes great in summer.', exampleJa: '夏に食べるチョコアイスは最高だね。' },
      dish_omurice: { en: 'omelet rice', ipa: '/ˈɑːm.lət raɪs/', kana: 'オムレット ライス', pos: '名詞', meaning: 'ケチャップライスをふわとろ卵（omelet）で包んだオムライス。', exampleEn: 'Omelet rice is a popular dish in Japan.', exampleJa: 'オムライスは日本でとても人気の料理だよ。' },
      dish_frypan: { en: 'frying pan', ipa: '/ˈfraɪ.ɪŋ pæn/', kana: 'フライング パン', pos: '名詞', meaning: 'いためる・焼く（fry）ときに使うフライパン。', exampleEn: 'We cook pancakes in a frying pan.', exampleJa: 'フライパンでパンケーキを焼くよ。' },
      // Plants & Decor
      plant_cactus: { en: 'cactus', ipa: '/ˈkæk.təs/', kana: 'カクタス', pos: '名詞', meaning: '少ない水でも元気に育つトゲトゲのサボテン。', exampleEn: 'A cactus does not need much water.', exampleJa: 'サボテンは水をあまり必要としないよ。' },
      decor_tv: { en: 'television', ipa: '/ˈtel.ə.vɪʒ.ən/', kana: 'テレビジョン', pos: '名詞', meaning: 'テレビのこと。ふだんの会話では短く TV（ティーヴィー）と言うよ。', exampleEn: 'We watch movies on the wide television.', exampleJa: 'ワイドテレビで映画を見るよ。' },
      decor_clock: { en: 'wall clock', ipa: '/wɔːl klɑːk/', kana: 'ウォール クロック', pos: '名詞', meaning: '壁にかける時計。腕時計は watch、置き・掛け時計は clock だよ。', exampleEn: 'Check the wall clock so you are not late.', exampleJa: '遅れないように掛け時計を見てね。' },
      decor_curtain: { en: 'curtain', ipa: '/ˈkɜːr.tən/', kana: 'カーテン', pos: '名詞', meaning: '窓にかけて光を調整したりお部屋をかざるカーテン。', exampleEn: 'Open the pink curtains to let the sunshine in.', exampleJa: 'ピンクのカーテンを開けて太陽の光を入れよう。' },
      decor_bear: { en: 'teddy bear', ipa: '/ˈted.i ber/', kana: 'テディ ベア', pos: '名詞', meaning: 'ふわふわでかわいいクマのぬいぐるみ。', exampleEn: 'I hug my teddy bear when I sleep.', exampleJa: '寝るときにくまのぬいぐるみをぎゅっとするよ。' },
      decor_guitar: { en: 'acoustic guitar', ipa: '/əˈkuː.stɪk ɡɪˈtɑːr/', kana: 'アコースティック ギター', pos: '名詞', meaning: '電気を使わずに木のひびきで鳴らすアコースティックギター（アコギ）。', exampleEn: 'He practices the acoustic guitar after school.', exampleJa: '彼は放課後にアコギを練習しているよ。' },
      decor_piggy: { en: 'piggy bank', ipa: '/ˈpɪɡ.i bæŋk/', kana: 'ピギー バンク', pos: '名詞', meaning: 'お金をコツコツためるぶたの貯金箱！bank は「銀行」という意味もあるよ。', exampleEn: 'I put my spare coins into my piggy bank.', exampleJa: 'あまったコインをぶたの貯金箱に入れるよ。' },
      decor_fridge: { en: 'refrigerator', ipa: '/rɪˈfrɪdʒ.ə.reɪ.tər/', kana: 'リフリジェレイター', pos: '名詞', meaning: '食べ物を冷やす冷蔵庫。短く fridge（フリッジ）とよく言うよ！', exampleEn: 'There is cold juice in the fridge.', exampleJa: '冷蔵庫の中に冷たいジュースがあるよ。' },
      decor_piano: { en: 'upright piano', ipa: '/ˈʌp.raɪt piˈæn.oʊ/', kana: 'アップライト ピアノ', pos: '名詞', meaning: '壁にそって置けるたて型のピアノ。', exampleEn: 'She plays a cheerful song on the piano.', exampleJa: '彼女はピアノで楽しい曲をひくよ。' },
      decor_alarm: { en: 'alarm clock', ipa: '/əˈlɑːrm klɑːk/', kana: 'アラーム クロック', pos: '名詞', meaning: '朝起きる時間にベルが鳴るめざまし時計。', exampleEn: 'My alarm clock rings at seven every morning.', exampleJa: 'めざまし時計が毎朝7時に鳴るよ。' },
      decor_globe: { en: 'globe', ipa: '/ɡloʊb/', kana: 'グローブ', pos: '名詞', meaning: '世界地図が丸いボールになった地球儀（ちきゅうぎ）。', exampleEn: 'Can you find Japan on the globe?', exampleJa: '地球儀で日本を見つけられる？' },
      decor_carpet: { en: 'carpet', ipa: '/ˈkɑːr.pət/', kana: 'カーペット', pos: '名詞', meaning: '床にしく大きなじゅうたんやラグマット。', exampleEn: 'The green carpet feels soft under my feet.', exampleJa: 'みどりのラグマットは足ざわりがやわらかいよ。' },
      app_microwave: { en: 'microwave', ipa: '/ˈmaɪ.kroʊ.weɪv/', kana: 'マイクロウェイブ', pos: '名詞', meaning: '食べ物をすばやくあたためる電子レンジ。', exampleEn: 'Heat the soup in the microwave for one minute.', exampleJa: 'スープを電子レンジで1分あたためてね。' },
      app_oventoaster: { en: 'toaster oven', ipa: '/ˈtoʊ.stər ˈʌv.ən/', kana: 'トースター オーブン', pos: '名詞', meaning: 'パンやグラタンをこんがり焼けるオーブントースター。', exampleEn: 'I bake cheese toast in the toaster oven.', exampleJa: 'オーブントースターでチーズトーストを焼くよ。' },
      app_poptoaster: { en: 'pop-up toaster', ipa: '/pɑːp ʌp ˈtoʊ.stər/', kana: 'ポップアップ トースター', pos: '名詞', meaning: '焼けるとパンがポンッと飛び出す（pop up）トースター。', exampleEn: 'The bread jumps out of the pop-up toaster!', exampleJa: 'トースターからパンがポンッと飛び出すよ！' },
      app_ricecooker: { en: 'rice cooker', ipa: '/raɪs ˈkʊk.ər/', kana: 'ライス クッカー', pos: '名詞', meaning: 'お米（rice）をふっくら炊く（cook）炊飯器。', exampleEn: 'The rice cooker makes warm, fluffy rice.', exampleJa: '炊飯器がほかほかのごはんを炊いてくれるよ。' },
      app_fan: { en: 'electric fan', ipa: '/ɪˈlek.trɪk fæn/', kana: 'エレクトリック ファン', pos: '名詞', meaning: '羽根をまわしてすずしい風を送る扇風機。', exampleEn: 'Turn on the electric fan on hot days.', exampleJa: '暑い日は扇風機をつけよう。' },
      app_robotvac: { en: 'robot vacuum', ipa: '/ˈroʊ.bɑːt ˈvæk.juːm/', kana: 'ロボット ヴァキューム', pos: '名詞', meaning: '自動でお部屋のホコリを吸い取るお掃除ロボット（vacuum＝掃除機）。', exampleEn: 'The robot vacuum cleans the floor by itself.', exampleJa: 'お掃除ロボットが自動で床をきれいにしてくれるよ。' },
      app_washer: { en: 'washing machine', ipa: '/ˈwɑː.ʃɪŋ məˈʃiːn/', kana: 'ウォッシング マシーン', pos: '名詞', meaning: 'よごれた洋服を洗う（wash）機械（machine）＝洗濯機。', exampleEn: 'Put the dirty socks in the washing machine.', exampleJa: 'よごれた靴下を洗濯機に入れてね。' },
      app_humidifier: { en: 'humidifier', ipa: '/hjuːˈmɪd.ə.faɪ.ər/', kana: 'ヒューミディファイアー', pos: '名詞', meaning: '乾燥したお部屋にうるおい（humidity）をあたえる加湿器。', exampleEn: 'We use a humidifier in winter.', exampleJa: '冬は加湿器を使うよ。' },
      app_minihum: { en: 'mini humidifier', ipa: '/ˈmɪn.i hjuːˈmɪd.ə.faɪ.ər/', kana: 'ミニ ヒューミディファイアー', pos: '名詞', meaning: '机の上にも置ける小さな（mini）加湿器。', exampleEn: 'This mini humidifier fits on my desk.', exampleJa: 'このミニ加湿器は机にぴったり置けるよ。' },
      app_headphone: { en: 'headphones', ipa: '/ˈhed.foʊnz/', kana: 'ヘッドフォンズ', pos: '名詞', meaning: '耳につけて音楽を聞くヘッドホン。左右ペアなので s がつくよ！', exampleEn: 'I listen to my favorite music with headphones.', exampleJa: 'ヘッドホンで好きな音楽を聞くよ。' },
      app_trashcan: { en: 'trash can', ipa: '/træʃ kæn/', kana: 'トラッシュ キャン', pos: '名詞', meaning: 'ゴミを入れるくずかご・ゴミ箱。イギリス英語では bin と言うよ。', exampleEn: 'Please throw the paper in the trash can.', exampleJa: '紙をくずかごに捨ててね。' },
      app_fridge_open: { en: 'full fridge', ipa: '/fʊl frɪdʒ/', kana: 'フル フリッジ', pos: '名詞', meaning: 'おいしい食べ物がいっぱい（full）入った冷蔵庫。', exampleEn: 'Our fridge is full of yummy snacks!', exampleJa: '冷蔵庫がおいしいおやつでいっぱいだよ！' },
      decor_vase: { en: 'flower vase', ipa: '/ˈflaʊ.ər veɪs/', kana: 'フラワー ヴェイス', pos: '名詞', meaning: 'お花をかざるための花瓶（vase）。', exampleEn: 'Put the fresh flowers in the vase.', exampleJa: 'きれいなお花を花瓶に生けよう。' },
      decor_tulip: { en: 'tulip', ipa: '/ˈtuː.lɪp/', kana: 'チューリップ', pos: '名詞', meaning: '春に咲くかわいいチューリップの花。', exampleEn: 'Pink tulips bloom in spring.', exampleJa: 'ピンクのチューリップは春に咲くよ。' },
      decor_xmastree: { en: 'Christmas tree', ipa: '/ˈkrɪs.məs triː/', kana: 'クリスマス ツリー', pos: '名詞', meaning: 'オーナメントや星をかざるクリスマスツリー。', exampleEn: 'We put a shiny star on top of the Christmas tree.', exampleJa: 'クリスマスツリーのてっぺんに光る星をかざるよ。' },
      decor_birdcage: { en: 'birdcage', ipa: '/ˈbɜːrd.keɪdʒ/', kana: 'バードケージ', pos: '名詞', meaning: 'おしゃれなアンティーク風の鳥かご（bird + cage）。', exampleEn: 'The antique birdcage looks nice near the window.', exampleJa: 'アンティークの鳥かごは窓の近くによく似合うね。' },
      decor_soccer: { en: 'soccer ball', ipa: '/ˈsɑː.kər bɔːl/', kana: 'サッカー ボール', pos: '名詞', meaning: 'サッカーで使う白黒のボール。イギリスでは football と言うよ。', exampleEn: 'Let us kick the soccer ball in the park!', exampleJa: '公園でサッカーボールをけろうよ！' },
      decor_violin: { en: 'violin', ipa: '/ˌvaɪ.əˈlɪn/', kana: 'ヴァイオリン', pos: '名詞', meaning: '弓で弦をひいて美しい音を出すクラシック楽器、バイオリン。', exampleEn: 'The violin makes a beautiful sound.', exampleJa: 'バイオリンは美しい音を奏でるよ。' },
      decor_trumpet: { en: 'trumpet', ipa: '/ˈtrʌm.pət/', kana: 'トランペット', pos: '名詞', meaning: '息をふきこんで元気な音を出す金色の管楽器、トランペット。', exampleEn: 'He plays the golden trumpet in the school band.', exampleJa: '彼は学校のブラスバンドで金のトランペットを吹いているよ。' },
      decor_drumset: { en: 'drum set', ipa: '/drʌm set/', kana: 'ドラム セット', pos: '名詞', meaning: 'スティックでたたいてリズムをきざむドラムセット。', exampleEn: 'Playing the drum set is so exciting!', exampleJa: 'ドラムセットをたたくのはすごく楽しいよ！' },
      decor_treasure: { en: 'treasure chest', ipa: '/ˈtreʒ.ər tʃest/', kana: 'トレジャー チェスト', pos: '名詞', meaning: '宝物（treasure）が入ったひみつの箱（chest）！', exampleEn: 'What is inside the secret treasure chest?', exampleJa: 'ひみつの宝箱の中には何が入っているのかな？' },
      decor_trophy: { en: 'gold trophy', ipa: '/ɡoʊld ˈtroʊ.fi/', kana: 'ゴールド トロフィー', pos: '名詞', meaning: 'がんばった証にもらえるキラキラの金色トロフィー。', exampleEn: 'Our team won the gold trophy!', exampleJa: 'わたしたちのチームが金のトロフィーを勝ち取ったよ！' },
      decor_present: { en: 'gift box', ipa: '/ɡɪft bɑːks/', kana: 'ギフト ボックス', pos: '名詞', meaning: 'リボンがかかったプレゼント箱。present box とも言えるよ。', exampleEn: 'This gift box has a cute red ribbon.', exampleJa: 'このプレゼント箱にはかわいい赤いリボンがついているよ。' },
      decor_balloon: { en: 'balloon', ipa: '/bəˈluːn/', kana: 'バルーン', pos: '名詞', meaning: '空にふわふわ浮かぶふうせん。', exampleEn: 'The yellow balloon floats up into the sky.', exampleJa: 'きいろい風船が空へふわふわ浮かんでいくよ。' },
      decor_daruma: { en: 'daruma doll', ipa: '/dəˈruː.mə dɑːl/', kana: 'ダルマ ドール', pos: '名詞', meaning: '願いごとをかなえる日本の縁起物「ダルマ」。', exampleEn: 'People make a wish on a daruma doll.', exampleJa: 'みんなダルマに願いごとをするよ。' },
      decor_snowman: { en: 'snowman', ipa: '/ˈsnoʊ.mæn/', kana: 'スノーマン', pos: '名詞', meaning: '雪（snow）をまるめて作る雪だるま。', exampleEn: 'We built a cute snowman with a scarf.', exampleJa: 'マフラーをしたかわいい雪だるまを作ったよ。' },
      decor_gacha: { en: 'capsule toy machine', ipa: '/ˈkæp.səl tɔɪ məˈʃiːn/', kana: 'カプセル トイ マシーン', pos: '名詞', meaning: 'ハンドルを回すとカプセルが出てくるガチャマシン！', exampleEn: 'I turned the handle of the capsule toy machine.', exampleJa: 'ガチャマシンのハンドルを回したよ。' },
      decor_monitor: { en: 'monitor', ipa: '/ˈmɑː.nə.tər/', kana: 'モニター', pos: '名詞', meaning: 'きれいな風景や映像をうつすディスプレイモニター。', exampleEn: 'The monitor shows a peaceful nature view.', exampleJa: 'モニターにおだやかな自然の風景がうつっているよ。' },
      // Pets
      pet_cat: { en: 'cat', ipa: '/kæt/', kana: 'キャット', pos: '名詞', meaning: '毛づくろいが大好きなかわいいネコ。子猫は kitten と言うよ。', exampleEn: 'The cute cat is grooming its fur.', exampleJa: 'かわいいネコが毛づくろいをしているよ。' },
      pet_shiba: { en: 'Shiba Inu', ipa: '/ˈʃiː.bə ˈiː.nuː/', kana: 'シバ イヌ', pos: '名詞', meaning: '日本原産の元気な柴犬！世界中でも Shiba Inu で通じるよ。', exampleEn: 'My black Shiba Inu wags its tail happily.', exampleJa: 'わたしの黒しば犬がうれしそうにしっぽをふっているよ。' },
      pet_rabbit: { en: 'white rabbit', ipa: '/waɪt ˈræb.ɪt/', kana: 'ホワイト ラビット', pos: '名詞', meaning: '長い耳がチャームポイントのしろウサギ。bunny（バニー）とも言うよ。', exampleEn: 'The white rabbit hops around my room.', exampleJa: 'しろウサギが部屋の中をぴょんぴょん跳ねているよ。' },
      pet_penguin: { en: 'penguin', ipa: '/ˈpeŋ.ɡwɪn/', kana: 'ペンギン', pos: '名詞', meaning: 'よちよち歩きと泳ぎが得意なペンギン。', exampleEn: 'The cute penguin loves swimming in cold water.', exampleJa: 'かわいいペンギンは冷たい水で泳ぐのが大好きだよ。' },
      pet_mikeneko: { en: 'calico cat', ipa: '/ˈkæl.ɪ.koʊ kæt/', kana: 'キャリコ キャット', pos: '名詞', meaning: '白・茶・黒の3色もようの三毛猫（calico cat）。', exampleEn: 'The calico cat sits quietly by the window.', exampleJa: '三毛猫が窓のそばでおとなしく座っているよ。' },
      pet_poodle: { en: 'toy poodle', ipa: '/tɔɪ ˈpuː.dəl/', kana: 'トイ プードル', pos: '名詞', meaning: 'くるくるの毛がぬいぐるみみたいなトイプードル。', exampleEn: 'The fluffy toy poodle loves to play fetch.', exampleJa: 'ふわふわのトイプードルはボール遊びが大好きだよ。' },
      pet_corgi: { en: 'corgi', ipa: '/ˈkɔːr.ɡi/', kana: 'コーギー', pos: '名詞', meaning: 'みじかい足ともふもふのおしりがかわいいコーギー犬。', exampleEn: 'The corgi runs fast with its short legs.', exampleJa: 'コーギーは短い足で速く走るよ。' },
      pet_pome: { en: 'Pomeranian', ipa: '/ˌpɑː.məˈreɪ.ni.ən/', kana: 'ポメラニアン', pos: '名詞', meaning: 'まるまるふわふわの小さな犬、ポメラニアン。', exampleEn: 'The Pomeranian looks like a little cotton ball.', exampleJa: 'ポメラニアンは小さなわたあめみたいだね。' },
      pet_owl: { en: 'owl', ipa: '/aʊl/', kana: 'アウル', pos: '名詞', meaning: '夜に目がよく見える知恵の鳥、フクロウ。', exampleEn: 'The sleepy owl rests during the daytime.', exampleJa: 'ねむりフクロウは昼間のあいだ休んでいるよ。' },
      pet_kabuto: { en: 'rhinoceros beetle', ipa: '/raɪˈnɑː.sər.əs ˈbiː.təl/', kana: 'ライノセラス ビートル', pos: '名詞', meaning: 'りっぱなツノがかっこいい夏の人気者、かぶとむし！', exampleEn: 'I found a strong rhinoceros beetle in summer.', exampleJa: '夏に強そうなかぶとむしを見つけたよ。' },
      pet_dino: { en: 'Triceratops', ipa: '/traɪˈser.ə.tɑːps/', kana: 'トライセラトップス', pos: '名詞', meaning: '3本のツノ（tri＝3）をもつ恐竜、トリケラトプス！', exampleEn: 'Triceratops had three big horns on its head.', exampleJa: 'トリケラトプスは頭に3本の大きなツノがあったよ。' }
    };

    const WORD_DICT = {
      'おこづかい残高': { en: 'allowance balance', ipa: '/əˈlaʊ.əns ˈbæl.əns/', kana: 'アラウアンス バランス', pos: '名詞', meaning: 'いま手元に残っているおこづかいの合計金額のことだよ。', exampleEn: 'I checked my allowance balance before shopping.', exampleJa: '買い物の前におこづかい残高を確認したよ。' },
      '残高': { en: 'balance', ipa: '/ˈbæl.əns/', kana: 'バランス', pos: '名詞', meaning: '使ったあとに残っているお金の額。「つりあい」という意味もあるよ。', exampleEn: 'My balance is 2,480 yen right now.', exampleJa: 'いまの残高は2,480円だよ。' },
      '節約率': { en: 'savings rate', ipa: '/ˈseɪ.vɪŋz reɪt/', kana: 'セイビングズ レイト', pos: '名詞', meaning: '予算のうち、使わずにどれくらい残せているかの割合（％）。', exampleEn: 'My savings rate is over 70 percent this month!', exampleJa: '今月の節約率は70％以上だよ！' },
      '予算': { en: 'budget', ipa: '/ˈbʌdʒ.ɪt/', kana: 'バジェット', pos: '名詞', meaning: '「今月はこれだけ使おう」とあらかじめ決めておくお金の計画。', exampleEn: 'I try to stay within my monthly budget.', exampleJa: '毎月の予算の中でおさまるようにしているよ。' },
      '支出': { en: 'expense', ipa: '/ɪkˈspens/', kana: 'エクスペンス', pos: '名詞', meaning: '買い物などで使ったお金のこと。spending（スペンディング）とも言うよ。', exampleEn: 'Write down every expense in your notebook.', exampleJa: 'すべての支出をノートに記録しよう。' },
      '収入': { en: 'income', ipa: '/ˈɪn.kʌm/', kana: 'インカム', pos: '名詞', meaning: 'おこづかいやお手伝いでもらったお金のこと。in（入る）＋come（来る）！', exampleEn: 'Doing chores is a great way to earn income.', exampleJa: 'お手伝いは収入をふやすいい方法だよ。' },
      'おこづかい': { en: 'allowance', ipa: '/əˈlaʊ.əns/', kana: 'アラウアンス', pos: '名詞', meaning: '毎月・毎週決まってもらうおこづかい。pocket money とも言うよ！', exampleEn: 'I save half of my allowance every month.', exampleJa: '毎月おこづかいの半分を貯金しているよ。' },
      'お小遣い': { en: 'pocket money', ipa: '/ˈpɑː.kɪt ˈmʌn.i/', kana: 'ポケット マニー', pos: '名詞', meaning: '子どもが自由に使えるおこづかい。allowance とも言うよ。', exampleEn: 'I bought a comic book with my pocket money.', exampleJa: 'お小遣いでマンガを買ったよ。' },
      'トーク記帳': { en: 'chat ledger', ipa: '/tʃæt ˈledʒ.ər/', kana: 'チャット レジャー', pos: '名詞', meaning: 'チャット（おしゃべり）みたいに楽しくお金の記録（ledger）をつけること！', exampleEn: 'Using a chat ledger makes tracking money fun.', exampleJa: 'トーク記帳を使うとお金の管理が楽しくなるよ。' },
      '記帳': { en: 'record', ipa: '/rɪˈkɔːrd/', kana: 'リコード', pos: '動詞/名詞', meaning: '使ったお金やもらったお金を忘れずに書きとめること。', exampleEn: 'I record my spending every day after school.', exampleJa: '毎日放課後に使ったお金を記帳しているよ。' },
      'マイルーム': { en: 'my room', ipa: '/maɪ ruːm/', kana: 'マイ ルーム', pos: '名詞', meaning: '集めた家具やペットを自由に飾れる自分だけのお部屋！', exampleEn: 'Welcome to my room! I decorated it myself.', exampleJa: 'マイルームへようこそ！自分でかざったんだよ。' },
      'お手伝い': { en: 'chores', ipa: '/tʃɔːrz/', kana: 'チョアーズ', pos: '名詞', meaning: 'お皿あらいや掃除など、おうちで家族を助けるお仕事のこと。', exampleEn: 'I help my family with chores on weekends.', exampleJa: '週末に家族のお手伝いをしているよ。' },
      'お皿あらい': { en: 'washing dishes', ipa: '/ˈwɑː.ʃɪŋ ˈdɪʃ.ɪz/', kana: 'ウォッシング ディッシズ', pos: '名詞句', meaning: 'ごはんのあとに食器を洗うお手伝い。do the dishes とも言うよ！', exampleEn: 'I do the dishes after dinner.', exampleJa: '晩ごはんのあとにお皿あらいをするよ。' },
      'お部屋のかたづけ': { en: 'tidying up', ipa: '/ˈtaɪ.di.ɪŋ ʌp/', kana: 'タイディイング アップ', pos: '動詞句', meaning: '散らかったものを元の場所にもどしてきれいにすること。', exampleEn: 'Tidying up my room feels so refreshing.', exampleJa: 'お部屋のかたづけをするとすっきりするね。' },
      'お風呂そうじ': { en: 'cleaning the bath', ipa: '/ˈkliː.nɪŋ ðə bæθ/', kana: 'クリーニング ザ バス', pos: '名詞句', meaning: 'お風呂をピカピカにみがくお手伝い。', exampleEn: 'I earned points by cleaning the bath.', exampleJa: 'お風呂そうじをしてポイントをもらったよ。' },
      '洗濯物をたたむ': { en: 'folding laundry', ipa: '/ˈfoʊl.dɪŋ ˈlɔːn.dri/', kana: 'フォールディング ランドリー', pos: '名詞句', meaning: 'かわいた洋服（laundry）をきれいにたたむ（fold）お手伝い。', exampleEn: 'Folding laundry is easy once you practice.', exampleJa: '練習すると洗濯物をたたむのは簡単だよ。' },
      'ガチャ券': { en: 'gacha ticket', ipa: '/ˈɡɑː.tʃə ˈtɪk.ɪt/', kana: 'ガチャ チケット', pos: '名詞', meaning: '家具やペットが当たるガチャを回せるチケット！', exampleEn: 'I got a gacha ticket for recording my budget.', exampleJa: '記帳をしてガチャ券をもらったよ。' },
      'ガチャ': { en: 'capsule toy', ipa: '/ˈkæp.səl tɔɪ/', kana: 'カプセル トイ', pos: '名詞', meaning: '何が出るかわくわくするガチャガチャ。英語では capsule toy や gacha と言うよ。', exampleEn: 'What furniture will I get from the gacha?', exampleJa: 'ガチャからどんな家具が出るかな？' },
      'フレンド': { en: 'friends', ipa: '/frendz/', kana: 'フレンズ', pos: '名詞', meaning: 'お部屋に遊びに行ったり家具を交換したりできるお友だち。', exampleEn: 'I love visiting my friends and seeing their rooms.', exampleJa: 'フレンドのお部屋に遊びに行くのが大好きだよ。' },
      'ほしい物目標': { en: 'wishlist goal', ipa: '/ˈwɪʃ.lɪst ɡoʊl/', kana: 'ウィッシュリスト ゴール', pos: '名詞', meaning: '「これが買いたい！」という欲しいもの（wishlist）の貯金目標（goal）。', exampleEn: 'I am saving money for my wishlist goal.', exampleJa: 'ほしい物目標のためにお金をためているよ。' },
      '目標': { en: 'goal', ipa: '/ɡoʊl/', kana: 'ゴール', pos: '名詞', meaning: '達成したいめあてのこと。サッカーのゴールと同じ言葉だよ！', exampleEn: 'Keep going until you reach your goal!', exampleJa: '目標に届くまでがんばろう！' },
      'カテゴリ': { en: 'category', ipa: '/ˈkæt.ə.ɡɔːr.i/', kana: 'カテゴリー', pos: '名詞', meaning: 'スイーツや文具など、同じ仲間のグループ分けのこと。', exampleEn: 'Which category does this pen belong to?', exampleJa: 'このペンはどのカテゴリに入るかな？' },
      'スイーツ・カフェ': { en: 'sweets & cafe', ipa: '/swiːts ænd kæˈfeɪ/', kana: 'スイーツ アンド カフェ', pos: '名詞', meaning: 'お菓子やケーキ、ドリンクなどのカテゴリ。', exampleEn: 'I spent 240 yen on sweets and cafe treats.', exampleJa: 'スイーツ・カフェに240円使ったよ。' },
      '推し活・グッズ': { en: 'fandom goods', ipa: '/ˈfæn.dəm ɡʊdz/', kana: 'ファンダム グッズ', pos: '名詞', meaning: '大好きなキャラクターやアーティストを応援するグッズ！merch とも言うよ。', exampleEn: 'I saved up to buy my favorite fandom goods.', exampleJa: 'お気に入りの推し活グッズを買うために貯金したよ。' },
      '文具・雑貨': { en: 'stationery', ipa: '/ˈsteɪ.ʃə.ner.i/', kana: 'ステイショナリー', pos: '名詞', meaning: 'ペンやノート、消しゴムなどの文房具のこと。', exampleEn: 'This shop sells cute stationery.', exampleJa: 'このお店はかわいい文具を売っているよ。' },
      'ゲーム・課金': { en: 'video games', ipa: '/ˈvɪd.i.oʊ ɡeɪmz/', kana: 'ビデオ ゲームズ', pos: '名詞', meaning: 'ゲームソフトやゲーム内アイテムのカテゴリ。', exampleEn: 'I play video games after finishing my homework.', exampleJa: '宿題が終わったあとにゲームをするよ。' },
      '本・マンガ': { en: 'books & manga', ipa: '/bʊks ænd ˈmæŋ.ɡə/', kana: 'ブックス アンド マンガ', pos: '名詞', meaning: '読書用の本やマンガ。manga はそのまま英語でも通じるよ！', exampleEn: 'Japanese manga is famous all over the world.', exampleJa: '日本のマンガは世界中で有名だよ。' },
      'タピオカ': { en: 'boba tea', ipa: '/ˈboʊ.bə tiː/', kana: 'ボバ ティー', pos: '名詞', meaning: 'もちもちのタピオカが入った甘いミルクティー。bubble tea とも言うよ！', exampleEn: 'I drank boba tea with my friends after school.', exampleJa: '放課後に友だちとタピオカを飲んだよ。' },
      'カラーペン': { en: 'colored pen', ipa: '/ˈkʌl.ərd pen/', kana: 'カラード ペン', pos: '名詞', meaning: 'ノートをカラフルにまとめられる色のついたペン。', exampleEn: 'I bought two new colored pens for my notes.', exampleJa: 'ノート用に新しいカラーペンを2本買ったよ。' },
      'ワイヤレスイヤホン': { en: 'wireless earbuds', ipa: '/ˈwaɪr.ləs ˈɪr.bʌdz/', kana: 'ワイヤレス イヤーバッズ', pos: '名詞', meaning: '線（wire）がない（less）から wireless！耳につけるイヤホン。', exampleEn: 'My goal is to buy wireless earbuds.', exampleJa: 'わたしの目標はワイヤレスイヤホンを買うことだよ。' },
      '現金': { en: 'cash', ipa: '/kæʃ/', kana: 'キャッシュ', pos: '名詞', meaning: 'お札やコインなど、手にとれる本当のお金のこと。', exampleEn: 'I paid for the snack in cash.', exampleJa: 'おやつ代を現金で払ったよ。' },
      'ICカード': { en: 'transit card', ipa: '/ˈtræn.zɪt kɑːrd/', kana: 'トランジット カード', pos: '名詞', meaning: 'ピッとかざして電車や買い物ができる電子マネーカード。', exampleEn: 'I tapped my transit card at the station.', exampleJa: '駅でICカードをピッとかざしたよ。' },
      '図鑑': { en: 'catalog', ipa: '/ˈkæt.ə.lɔːɡ/', kana: 'カタログ', pos: '名詞', meaning: '集めたアイテムをずらっと見て楽しめるコレクション図鑑！', exampleEn: 'I want to complete the whole furniture catalog.', exampleJa: '家具図鑑をぜんぶコンプリートしたいな。' },
      'ログインボーナス': { en: 'login bonus', ipa: '/ˈlɔːɡ.ɪn ˈboʊ.nəs/', kana: 'ログイン ボーナス', pos: '名詞', meaning: '毎日アプリを開くことでもらえる特別なごほうび（bonus）。', exampleEn: 'Don’t forget to claim your daily login bonus!', exampleJa: '毎日のログインボーナスを受け取るのを忘れないでね！' },
      '連続': { en: 'streak', ipa: '/striːk/', kana: 'ストリーク', pos: '名詞', meaning: '休まずに毎日つづけている記録のこと！', exampleEn: 'I have a three-day streak going!', exampleJa: '3日連続の記録がつづいているよ！' },
      'ミッション': { en: 'mission', ipa: '/ˈmɪʃ.ən/', kana: 'ミッション', pos: '名詞', meaning: 'クリアすると報酬がもらえるチャレンジ課題。', exampleEn: 'Complete the mission to get a rare item.', exampleJa: 'ミッションをクリアしてレアアイテムをゲットしよう。' },
      '交換': { en: 'trade', ipa: '/treɪd/', kana: 'トレード', pos: '動詞/名詞', meaning: '持っているものと相手のものを取りかえっこすること。exchange とも言うよ。', exampleEn: 'Would you like to trade stickers with me?', exampleJa: 'わたしとシールを交換しない？' },
      'いいね': { en: 'like', ipa: '/laɪk/', kana: 'ライク', pos: '動詞/名詞', meaning: '「すてきだね！」と応援の気持ちを伝えるハートマーク。', exampleEn: 'I gave a like to Miyu’s cute room!', exampleJa: 'ミユのかわいいお部屋にいいねを送ったよ！' },
      'ポイント': { en: 'points', ipa: '/pɔɪnts/', kana: 'ポインツ', pos: '名詞', meaning: 'お手伝いなどでたまる点数。ためるとおこづかいに換金できるよ。', exampleEn: 'I earned fifty points by washing dishes.', exampleJa: 'お皿あらいをして50ポイントもらったよ。' },
      '換金': { en: 'exchange for cash', ipa: '/ɪksˈtʃeɪndʒ fɔːr kæʃ/', kana: 'エクスチェンジ フォー キャッシュ', pos: '動詞句', meaning: 'ためたポイントを本物のお金（おこづかい）にかえること。', exampleEn: 'You can exchange 50 points for 50 yen.', exampleJa: '50ポイントを50円に換金できるよ。' },
      'ホーム': { en: 'home', ipa: '/hoʊm/', kana: 'ホーム', pos: '名詞', meaning: 'アプリの最初の画面や、あたたかい「おうち」のこと。', exampleEn: 'Tap Home to see your balance overview.', exampleJa: 'ホームをタップして残高のまとめを見よう。' },
      '設定': { en: 'settings', ipa: '/ˈset.ɪŋz/', kana: 'セッティングズ', pos: '名詞', meaning: 'アプリのルールやロック機能を調整するメニュー。', exampleEn: 'You can turn on parent lock in settings.', exampleJa: '設定から親ロックをONにできるよ。' },
      '親モード': { en: 'parent mode', ipa: '/ˈper.ənt moʊd/', kana: 'ペアレント モード', pos: '名詞', meaning: 'おうちの人が予算変更やお手伝い承認をするためのモード。', exampleEn: 'Switch to parent mode to approve chores.', exampleJa: 'お手伝いを承認するには親モードに切り替えてね。' },
      '履歴': { en: 'history', ipa: '/ˈhɪs.tər.i/', kana: 'ヒストリー', pos: '名詞', meaning: 'これまでに記帳した記録の一覧。「歴史」という意味もあるよ。', exampleEn: 'Check your history to see what you bought.', exampleJa: '何を買ったか履歴を見て確認しよう。' },
      '壁紙': { en: 'wallpaper', ipa: '/ˈwɔːlˌpeɪ.pər/', kana: 'ウォールペーパー', pos: '名詞', meaning: 'お部屋の壁（wall）にはる紙（paper）のこと！', exampleEn: 'Let us change the wallpaper to a new pattern.', exampleJa: '壁紙を新しい柄に変えてみよう。' },
      '家具': { en: 'furniture', ipa: '/ˈfɜːr.nɪ.tʃər/', kana: 'ファーニチャー', pos: '名詞', meaning: 'ソファやテーブル、本棚などお部屋に置く道具ぜんたいのこと。', exampleEn: 'I arranged the furniture in my room.', exampleJa: 'お部屋の家具をきれいに並べたよ。' },
      'ペット': { en: 'pet', ipa: '/pet/', kana: 'ペット', pos: '名詞', meaning: 'おうちで可愛がる動物（ネコや犬など）。', exampleEn: 'My favorite pet in the room is the rabbit.', exampleJa: 'お部屋でお気に入りのペットはウサギだよ。' },
      '灯り': { en: 'lighting', ipa: '/ˈlaɪ.tɪŋ/', kana: 'ライティング', pos: '名詞', meaning: 'お部屋をやさしく照らすランプやシャンデリアなどの照明。', exampleEn: 'Warm lighting makes a room feel cozy.', exampleJa: 'あたたかい灯りは部屋を居心地よくするよ。' },
      '食器': { en: 'tableware', ipa: '/ˈteɪ.bəl.wer/', kana: 'テーブルウェア', pos: '名詞', meaning: 'カップやお皿など、テーブルで使ううつわのこと。', exampleEn: 'Cute tableware makes snack time special.', exampleJa: 'かわいい食器があるとおやつの時間が特別になるね。' },
      '植物': { en: 'plants', ipa: '/plænts/', kana: 'プランツ', pos: '名詞', meaning: 'サボテンやお花など、お部屋にみどりをそえる植物。', exampleEn: 'Green plants make the room look fresh.', exampleJa: 'みどりの植物はお部屋をさわやかに見せるよ。' },
      '反転': { en: 'flip', ipa: '/flɪp/', kana: 'フリップ', pos: '動詞', meaning: 'シールや画像の向きを左右ひっくり返すこと。', exampleEn: 'Tap flip to face the sofa the other way.', exampleJa: '反転をタップしてソファを反対向きにしよう。' },
      '片付ける': { en: 'put away', ipa: '/pʊt əˈweɪ/', kana: 'プット アウェイ', pos: '動詞句', meaning: '出したものをしまってお部屋をすっきりさせること。', exampleEn: 'Put away the sticker when you do not need it.', exampleJa: '使わないシールは片付けよう。' },
      'サイズ': { en: 'size', ipa: '/saɪz/', kana: 'サイズ', pos: '名詞', meaning: '大きさのこと。スライダーで大きくしたり小さくしたりできるよ。', exampleEn: 'Adjust the size of the sticker with the slider.', exampleJa: 'スライダーでシールのサイズを調整しよう。' }
    };

    // Build reverse image URL lookup from FURNITURE_CATALOG & IRA
    const IMG_TO_ITEM_ID = {};
    FURNITURE_CATALOG.forEach(it => {
      if (it.img) IMG_TO_ITEM_ID[it.img] = it.id;
    });

    function buildEntryFromItemId(itemId) {
      const catItem = getItem(itemId);
      const dict = ITEM_DICT[itemId];
      if (!catItem || !dict) return null;
      return {
        key: 'item_' + itemId,
        ja: catItem.name,
        en: dict.en,
        ipa: dict.ipa,
        kana: dict.kana,
        pos: dict.pos || '名詞',
        meaning: dict.meaning,
        exampleEn: dict.exampleEn,
        exampleJa: dict.exampleJa,
        img: catItem.img || null,
        css: catItem.css || null,
        emoji: catItem.emoji || '✨',
        kind: 'イラスト・家具'
      };
    }

    function matchWordFromText(rawText) {
      if (!rawText) return null;
      const clean = rawText.replace(/\s+/g, ' ').trim();
      if (!clean) return null;

      // 1. Check exact or substring match in WORD_DICT (longest key first)
      const wordKeys = Object.keys(WORD_DICT).sort((a, b) => b.length - a.length);
      for (const k of wordKeys) {
        if (clean.includes(k)) {
          const d = WORD_DICT[k];
          return {
            key: 'word_' + k,
            ja: k,
            en: d.en,
            ipa: d.ipa,
            kana: d.kana,
            pos: d.pos || '名詞',
            meaning: d.meaning,
            exampleEn: d.exampleEn,
            exampleJa: d.exampleJa,
            img: null,
            emoji: '📖',
            kind: '単語・ことば'
          };
        }
      }

      // 2. Check furniture Japanese names
      const sortedItems = [...FURNITURE_CATALOG].sort((a, b) => b.name.length - a.name.length);
      for (const it of sortedItems) {
        if (clean.includes(it.name)) {
          return buildEntryFromItemId(it.id);
        }
      }
      return null;
    }

    function resolveDictEntry(target, clientX, clientY) {
      if (!target || !(target instanceof Element)) return null;

      // Skip inside the dictionary popover itself
      if (target.closest('#dictPopover')) return null;

      // 1. Placed room sticker
      const placedEl = target.closest('.room-placed-item[data-placed-uid]');
      if (placedEl) {
        const uid = placedEl.dataset.placedUid;
        let placed = state.room.placed.find(p => p.uid === uid);
        if (!placed && state.visitingFriendId) {
          const fr = state.friends.find(f => f.id === state.visitingFriendId);
          if (fr) placed = fr.items.find(p => p.uid === uid);
        }
        if (placed) return { entry: buildEntryFromItemId(placed.itemId), anchorEl: placedEl };
      }

      // 2. Inventory item / Catalog item / Trade offer item / Wall or Floor
      const invEl = target.closest('[data-inv-item], [data-catalog-item], [data-offer-mine], [data-dict-item]');
      if (invEl) {
        const id = invEl.dataset.invItem || invEl.dataset.catalogItem || invEl.dataset.offerMine || invEl.dataset.dictItem;
        const entry = buildEntryFromItemId(id);
        if (entry) return { entry, anchorEl: invEl };
      }

      // 3. Direct <img> tag (e.g., piggy bank avatar, gacha preview, friend trade visual)
      const imgEl = target.closest('img');
      if (imgEl) {
        const mappedId = IMG_TO_ITEM_ID[imgEl.src];
        if (mappedId) {
          const entry = buildEntryFromItemId(mappedId);
          if (entry) return { entry, anchorEl: imgEl };
        }
        if (imgEl.alt) {
          const byAlt = matchWordFromText(imgEl.alt);
          if (byAlt) return { entry: byAlt, anchorEl: imgEl };
        }
      }

      // 4. Text under pointer (try local caret sentence/node first, then element, then parent)
      let localText = '';
      try {
        if (document.caretRangeFromPoint) {
          const range = document.caretRangeFromPoint(clientX, clientY);
          if (range && range.startContainer && range.startContainer.nodeType === 3) {
            localText = range.startContainer.textContent || '';
          }
        } else if (document.caretPositionFromPoint) {
          const pos = document.caretPositionFromPoint(clientX, clientY);
          if (pos && pos.offsetNode && pos.offsetNode.nodeType === 3) {
            localText = pos.offsetNode.textContent || '';
          }
        }
      } catch (e) {}

      if (localText) {
        const entry = matchWordFromText(localText);
        if (entry) return { entry, anchorEl: target };
      }

      // Walk up up to 3 levels to match button/heading/label text
      let cur = target;
      for (let i = 0; i < 3 && cur && cur !== document.body; i++) {
        const txt = (cur.textContent || '').trim();
        if (txt && txt.length <= 60) {
          const entry = matchWordFromText(txt);
          if (entry) return { entry, anchorEl: cur };
        }
        cur = cur.parentElement;
      }

      return null;
    }

    function speakEnglish(text, rate = 0.92, btnEl = null) {
      if (typeof window.speechSynthesis === 'undefined') {
        showToast('このブラウザは音声読み上げに未対応です', 'amber');
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = rate;
        utter.pitch = 1.02;
        const voices = window.speechSynthesis.getVoices() || [];
        const enVoice = voices.find(v => v.lang === 'en-US' && /Google|Samantha|Alex|Natural/i.test(v.name))
          || voices.find(v => v.lang === 'en-US')
          || voices.find(v => v.lang && v.lang.startsWith('en'));
        if (enVoice) utter.voice = enVoice;

        if (btnEl) {
          utter.onstart = () => btnEl.classList.add('speak-active');
          utter.onend = () => btnEl.classList.remove('speak-active');
          utter.onerror = () => btnEl.classList.remove('speak-active');
        }
        window.speechSynthesis.speak(utter);
      } catch (e) {
        showToast('音声を再生できませんでした', 'rose');
      }
    }

    function closeDictPopover() {
      const pop = document.getElementById('dictPopover');
      const bg = document.getElementById('dictBackdrop');
      if (pop) pop.classList.add('hidden');
      if (bg) bg.classList.add('hidden');
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    }

    function showDictPopover(entry, anchorRect) {
      if (!entry) return;
      const frame = document.querySelector('.iphone-frame');
      const pop = document.getElementById('dictPopover');
      const bg = document.getElementById('dictBackdrop');
      if (!frame || !pop || !bg) return;

      // Track learned words
      if (!Array.isArray(state.learnedWords)) state.learnedWords = [];
      if (!state.learnedWords.includes(entry.key)) {
        state.learnedWords.push(entry.key);
        saveState();
      }

      const thumbHtml = entry.img
        ? `<div class="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 p-1 flex items-center justify-center shrink-0"><img src="${entry.img}" referrerpolicy="no-referrer" alt="${escapeHtml(entry.ja)}" class="max-w-full max-h-full object-contain diorama-thumb" /></div>`
        : entry.css
          ? `<div class="w-11 h-11 rounded-2xl border-2 border-amber-300 ${entry.css} flex items-center justify-center text-lg shrink-0">${entry.emoji || '🏠'}</div>`
          : `<div class="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg shrink-0">${entry.emoji || '📖'}</div>`;

      pop.innerHTML = `
        <div id="dictArrowEl" class="dict-arrow top"></div>
        <div class="p-3.5 space-y-2.5">
          <!-- Header -->
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              ${thumbHtml}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[9px] font-black">${escapeHtml(entry.pos)}</span>
                  <span class="text-[11px] font-extrabold text-stone-500 truncate">${escapeHtml(entry.ja)}</span>
                </div>
                <p class="text-base font-black text-stone-900 leading-tight mt-0.5 break-words" style="font-family: 'Inter', sans-serif;">${escapeHtml(entry.en)}</p>
                <p class="text-[10px] font-bold text-emerald-700 mt-0.5">
                  <span class="font-mono text-stone-500">${escapeHtml(entry.ipa)}</span>
                  <span class="ml-1 text-emerald-700">（${escapeHtml(entry.kana)}）</span>
                </p>
              </div>
            </div>
            <button type="button" id="closeDictPopBtn" class="w-6 h-6 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 flex items-center justify-center text-xs font-black shrink-0">✕</button>
          </div>

          <!-- Audio Controls -->
          <div class="flex items-center gap-1.5">
            <button type="button" id="speakWordNormalBtn" class="flex-1 py-1.5 px-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-extrabold flex items-center justify-center gap-1 shadow-xs transition">
              <span>🔊</span><span>発音を聞く</span>
            </button>
            <button type="button" id="speakWordSlowBtn" class="py-1.5 px-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 text-[11px] font-extrabold flex items-center justify-center gap-1 transition">
              <span>🐢</span><span>ゆっくり</span>
            </button>
          </div>

          <!-- Meaning -->
          <div class="rounded-2xl bg-[#FAF6F0] border border-amber-200/80 px-3 py-2">
            <p class="text-[9px] font-black text-amber-800 mb-0.5">💡 意味・ポイント</p>
            <p class="text-[11px] font-bold text-stone-700 leading-relaxed">${escapeHtml(entry.meaning)}</p>
          </div>

          <!-- Example Sentence -->
          <div class="rounded-2xl bg-sky-50/90 border border-sky-200 px-3 py-2 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[9px] font-black text-sky-800">💬 例文</span>
              <button type="button" id="speakExampleBtn" class="px-2 py-0.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-[9px] font-extrabold flex items-center gap-0.5 transition">
                <span>🔊</span><span>例文を聞く</span>
              </button>
            </div>
            <p class="text-[11px] font-extrabold text-stone-800 leading-snug" style="font-family: 'Inter', sans-serif;">${escapeHtml(entry.exampleEn)}</p>
            <p class="text-[10px] font-bold text-stone-500 leading-snug">${escapeHtml(entry.exampleJa)}</p>
          </div>
        </div>
      `;

      bg.classList.remove('hidden');
      pop.classList.remove('hidden');
      pop.style.left = '10px';
      pop.style.top = '10px';

      // Measure and position cleanly inside .iphone-frame like an attached callout box
      const frameRect = frame.getBoundingClientRect();
      const popW = pop.offsetWidth;
      const popH = pop.offsetHeight;
      const pad = 10;

      const targetCenterX = (anchorRect.left + anchorRect.right) / 2 - frameRect.left;
      const targetTop = anchorRect.top - frameRect.top;
      const targetBottom = anchorRect.bottom - frameRect.top;

      let left = Math.round(targetCenterX - popW / 2);
      left = Math.max(pad, Math.min(frameRect.width - popW - pad, left));

      const spaceBelow = frameRect.height - targetBottom - 16;
      const spaceAbove = targetTop - 16;
      const arrow = document.getElementById('dictArrowEl');

      let top;
      if (spaceBelow >= popH || spaceBelow >= spaceAbove) {
        top = Math.min(frameRect.height - popH - pad, Math.max(pad, Math.round(targetBottom + 10)));
        if (arrow) {
          arrow.className = 'dict-arrow top';
          const arrowLeft = Math.max(18, Math.min(popW - 30, Math.round(targetCenterX - left - 6)));
          arrow.style.left = arrowLeft + 'px';
        }
      } else {
        top = Math.max(pad, Math.round(targetTop - popH - 10));
        if (arrow) {
          arrow.className = 'dict-arrow bottom';
          const arrowLeft = Math.max(18, Math.min(popW - 30, Math.round(targetCenterX - left - 6)));
          arrow.style.left = arrowLeft + 'px';
        }
      }

      pop.style.left = left + 'px';
      pop.style.top = top + 'px';

      document.getElementById('closeDictPopBtn').addEventListener('click', closeDictPopover);
      const normalBtn = document.getElementById('speakWordNormalBtn');
      const slowBtn = document.getElementById('speakWordSlowBtn');
      const exBtn = document.getElementById('speakExampleBtn');
      normalBtn.addEventListener('click', () => speakEnglish(entry.en, 0.92, normalBtn));
      slowBtn.addEventListener('click', () => speakEnglish(entry.en, 0.65, slowBtn));
      exBtn.addEventListener('click', () => speakEnglish(entry.exampleEn, 0.9, exBtn));

      // Auto-pronounce once gently on open? Let's speak right away since user gesture triggered it, or keep it responsive!
      speakEnglish(entry.en, 0.92, normalBtn);
    }

    // Long-press ring indicator & global pointer detector inside .iphone-frame
    let dictPressTimer = null;
    let dictRingTimer = null;
    let dictRingEl = null;
    let dictLongPressFired = false;
    let dictSuppressClickUntil = 0;

    function clearLongPressVisuals() {
      if (dictPressTimer) { clearTimeout(dictPressTimer); dictPressTimer = null; }
      if (dictRingTimer) { clearTimeout(dictRingTimer); dictRingTimer = null; }
      if (dictRingEl) { dictRingEl.remove(); dictRingEl = null; }
    }

    function showLongPressRing(x, y) {
      if (dictRingEl) dictRingEl.remove();
      const div = document.createElement('div');
      div.className = 'lp-ring';
      div.style.left = x + 'px';
      div.style.top = y + 'px';
      div.innerHTML = '<svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"></circle></svg>';
      document.body.appendChild(div);
      dictRingEl = div;
    }

    (function initLongPressDictionary() {
      const frame = document.querySelector('.iphone-frame');
      if (!frame) return;

      const bg = document.getElementById('dictBackdrop');
      if (bg) bg.addEventListener('click', closeDictPopover);

      let startX = 0;
      let startY = 0;

      frame.addEventListener('pointerdown', e => {
        if (state.dictEnabled === false) return;
        if (e.button && e.button !== 0) return;
        if (e.target.closest('#dictPopover') || e.target.closest('input') || e.target.closest('textarea') || e.target.closest('select')) return;

        const match = resolveDictEntry(e.target, e.clientX, e.clientY);
        if (!match) return;

        dictLongPressFired = false;
        startX = e.clientX;
        startY = e.clientY;
        const pressX = e.clientX;
        const pressY = e.clientY;

        clearLongPressVisuals();
        dictRingTimer = setTimeout(() => {
          showLongPressRing(pressX, pressY);
        }, 110);

        dictPressTimer = setTimeout(() => {
          clearLongPressVisuals();
          dictLongPressFired = true;
          dictSuppressClickUntil = Date.now() + 420;
          if (navigator.vibrate) { try { navigator.vibrate(18); } catch (err) {} }
          const rect = match.anchorEl && match.anchorEl.getBoundingClientRect
            ? match.anchorEl.getBoundingClientRect()
            : { left: pressX - 16, right: pressX + 16, top: pressY - 16, bottom: pressY + 16 };
          showDictPopover(match.entry, rect);
        }, 460);
      }, true);

      window.addEventListener('pointermove', e => {
        if (!dictPressTimer) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
          clearLongPressVisuals();
        }
      }, true);

      const cancelPress = () => {
        clearLongPressVisuals();
        setTimeout(() => { dictLongPressFired = false; }, 60);
      };
      window.addEventListener('pointerup', cancelPress, true);
      window.addEventListener('pointercancel', cancelPress, true);

      // Prevent button click right after a long-press opened the dictionary
      frame.addEventListener('click', e => {
        if (Date.now() < dictSuppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      // Suppress native browser right-click/long-press menu on matched elements
      frame.addEventListener('contextmenu', e => {
        if (state.dictEnabled === false) return;
        if (e.target.closest('#dictPopover')) return;
        const match = resolveDictEntry(e.target, e.clientX, e.clientY);
        if (match) e.preventDefault();
      });
    })();

    function openDictGuideModal() {
      const enabled = state.dictEnabled !== false;
      const learnedCount = Array.isArray(state.learnedWords) ? state.learnedWords.length : 0;
      const sampleKeys = [
        { type: 'word', key: 'おこづかい', label: '💴 おこづかい' },
        { type: 'word', key: '予算', label: '📊 予算' },
        { type: 'word', key: 'お手伝い', label: '🧹 お手伝い' },
        { type: 'item', key: 'sofa_cream', label: '🛋️ クリームソファ' },
        { type: 'item', key: 'pet_shiba', label: '🐶 黒しば犬' },
        { type: 'item', key: 'decor_piggy', label: '🐷 ぶたの貯金箱' }
      ];

      openModal(`
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-black text-stone-800">🔤 長押し英語ミニ辞書</h3>
            <button type="button" id="closeDictGuideM" class="text-stone-400 hover:text-stone-700 font-bold">✕</button>
          </div>

          <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2">
            <div>
              <p class="text-xs font-black text-emerald-900">長押し辞書機能</p>
              <p class="text-[10px] text-emerald-700 font-bold">ことばや家具イラストを約0.5秒長押し！</p>
            </div>
            <button type="button" id="toggleDictEnabledBtn" class="px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 transition ${enabled ? 'bg-emerald-500 text-white' : 'bg-stone-200 text-stone-600'}">
              ${enabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div class="p-3 rounded-2xl bg-[#FAF6F0] border border-amber-200 space-y-1.5 text-[11px] font-bold text-stone-700">
            <p>✨ <strong>使い方</strong></p>
            <p class="text-[10px] text-stone-600 leading-relaxed">画面の<strong>単語</strong>（残高・予算・お手伝い など）や、マイルーム・図鑑の<strong>家具・ペット画像</strong>を長押しすると、英語・発音記号・カタカナ読み・意味・例文が附属ボックスで出てくるよ！音声も聞けるよ🔊</p>
            <p class="text-[10px] text-emerald-700 font-extrabold pt-0.5">📚 これまでに調べた単語：${learnedCount} コ</p>
          </div>

          <div class="space-y-1.5">
            <p class="text-[10px] font-black text-stone-500">👇 タップしてお試しプレビュー</p>
            <div class="flex flex-wrap gap-1.5">
              ${sampleKeys.map(s => `
                <button type="button" data-sample-type="${s.type}" data-sample-key="${escapeHtml(s.key)}" class="dict-sample-btn px-2.5 py-1.5 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-[10px] font-extrabold text-stone-700 transition">${s.label}</button>
              `).join('')}
            </div>
          </div>

          <button type="button" id="closeDictGuideDone" class="w-full py-2 rounded-xl bg-stone-800 text-white text-xs font-extrabold">とじる</button>
        </div>
      `);

      document.getElementById('closeDictGuideM').addEventListener('click', closeModal);
      document.getElementById('closeDictGuideDone').addEventListener('click', closeModal);
      document.getElementById('toggleDictEnabledBtn').addEventListener('click', () => {
        state.dictEnabled = !(state.dictEnabled !== false);
        saveState();
        render();
        openDictGuideModal();
        showToast(state.dictEnabled ? '長押し英語辞書をONにしました🔤' : '長押し英語辞書をOFFにしました', state.dictEnabled ? 'emerald' : 'slate');
      });
      document.querySelectorAll('.dict-sample-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.dataset.sampleType;
          const key = btn.dataset.sampleKey;
          const entry = type === 'item' ? buildEntryFromItemId(key) : matchWordFromText(key);
          closeModal();
          if (entry) {
            const headerBtn = document.getElementById('dictGuideBtn');
            const rect = headerBtn ? headerBtn.getBoundingClientRect() : { left: 160, right: 220, top: 80, bottom: 110 };
            showDictPopover(entry, rect);
          }
        });
      });
    }

    document.getElementById('dictGuideBtn').addEventListener('click', openDictGuideModal);
    document.getElementById('statusClock').textContent = getTimeStr();
    render();

/* ================= Pair Cents Cloud & Cross-Tab Sync Hook ================= */
(function initPairCentsSync() {
  if (typeof window === 'undefined' || !window.PairCentsDB) return;
  const APP_KEY = 'room';
  const getFamilyId = () => {
    try {
      if (typeof state !== 'undefined') {
        return state.familyId || state.familyCode || (state.user && state.user.familyId) || window.PAIR_CENTS_CONFIG?.DEFAULT_FAMILY_ID || 'FAM-5284';
      }
    } catch (e) {}
    return window.PAIR_CENTS_CONFIG?.DEFAULT_FAMILY_ID || 'FAM-5284';
  };

  // Wrap saveState if defined
  if (typeof saveState === 'function') {
    const _origSaveState = saveState;
    saveState = function wrappedSaveState() {
      _origSaveState();
      try {
        if (typeof state !== 'undefined') {
          window.PairCentsDB.saveSnapshot(APP_KEY, getFamilyId(), state);
        }
      } catch (e) {}
    };
  }

  // Pull cloud snapshot on startup if Supabase is configured
  window.PairCentsDB.loadSnapshot(APP_KEY, getFamilyId()).then((remoteState) => {
    if (!remoteState || typeof state === 'undefined') return;
    try {
      Object.assign(state, remoteState);
      if (typeof render === 'function') render();
    } catch (e) {}
  });

  // Subscribe to live cloud updates
  window.PairCentsDB.subscribeSnapshot(APP_KEY, getFamilyId(), (remoteState) => {
    if (!remoteState || typeof state === 'undefined') return;
    try {
      Object.assign(state, remoteState);
      if (typeof render === 'function') render();
    } catch (e) {}
  });
})();

