<template>
  <div class="corner-button__container">
    <div class="animate__animated animate__wobble" ref="buttonContainer">
      <el-button type="primary" v-for="(item,index) in icons" :key="index"
                 style="background-color: royalblue"
                 icon="el-icon-save-batch" @click="onButtonClick(index)" circle/>
    </div>
  </div>
</template>

<script>

export default {
  props: {
    icons: {
      type: Array
    },
    clickEventNames: {
      type: Array
    }
  },
  data () {
    return {}
  },
  mounted () {
    this.setButtonIcon()
  },
  methods: {
    setButtonIcon () {
      const childrenNodes = this.$refs.buttonContainer.childNodes
      childrenNodes.forEach((node, index) => {
        let $i = node.getElementsByTagName('i')[0]
        $i.style.backgroundImage = `url(${require(`../icons${this.icons[index]}`)})`
      })
    },
    onButtonClick (index) {
      this.$parent[this.clickEventNames[index]]()
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss">
.corner-button {
  &__container {
    display: flex;
    flex-direction: column;
    position: absolute;
    right: 15px;
    bottom: 10px;
    align-items: flex-end;

    /* button的容器 */
    div {
      width: 40px;
    }

    button {
      &:hover {
        animation: heartBeat;
        animation-duration: 2s;
      }

      margin-left: 0 !important;
      margin-bottom: 8px;
      padding: 6px !important;
      /* 批量添加按钮 */
      .el-icon-save-batch {
        //background: url("../icons/png/save.png") center no-repeat;
        background-size: cover;

        &:before {
          content: "替";
          font-size: 26px;
          visibility: hidden;
        }
      }
    }
  }
}
</style>
